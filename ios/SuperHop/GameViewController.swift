import os
import UIKit
import WebKit

/// The whole app: the game's page over the full screen, and the launch picture on top of it until the first frame.
final class GameViewController: UIViewController {
    let saves = SaveVault()
    private var web: WKWebView!
    private var curtain: UIView?
    private let log = Logger(subsystem: "app.promobile.superhop", category: "game")

    // MARK: - the screen

    override var prefersStatusBarHidden: Bool { true }
    // the stick and the buttons sit by the edges: the first swipe there belongs to the game, the second to the system
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .landscape }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(named: "LaunchSky")
        web = makeWebView()
        web.frame = view.bounds
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        view.addSubview(web)
        dropCurtain()
        web.load(URLRequest(url: GameFiles.page))
        NotificationCenter.default.addObserver(self, selector: #selector(powerChanged), name: .NSProcessInfoPowerStateDidChange, object: nil)
    }

    /// WebKit draws 30 frames a second in Low Power Mode, and there is no public way round it. The game has to know: it
    /// must not take the phone for a slow one, and it tells the player. (The notice may come on any thread.)
    @objc private func powerChanged() {
        DispatchQueue.main.async { [weak self] in
            self?.web.evaluateJavaScript("hopLowPower = \(ProcessInfo.processInfo.isLowPowerModeEnabled); dispatchEvent(new Event('hop:power'))", completionHandler: nil)
        }
    }

    private func makeWebView() -> WKWebView {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(GameFiles(), forURLScheme: GameFiles.scheme)
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.dataDetectorTypes = []
        config.userContentController.add(Ear(self), name: "hop")
        config.userContentController.addUserScript(bootScript())

        let web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.isOpaque = false
        web.backgroundColor = .clear
        web.allowsLinkPreview = false
        web.allowsBackForwardNavigationGestures = false
        web.scrollView.isScrollEnabled = false
        web.scrollView.bounces = false
        web.scrollView.contentInsetAdjustmentBehavior = .never // the page minds the notch itself (viewport-fit=cover)
        #if DEBUG
        web.isInspectable = true
        #endif
        return web
    }

    /// The same sky and logo as the launch screen, so the app seems to open straight into the game.
    private func dropCurtain() {
        guard curtain == nil else { return }
        let sky = UIView(frame: view.bounds)
        sky.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        sky.backgroundColor = UIColor(named: "LaunchSky")
        let logo = UIImageView(image: UIImage(named: "LaunchLogo"))
        logo.translatesAutoresizingMaskIntoConstraints = false
        sky.addSubview(logo)
        view.addSubview(sky)
        NSLayoutConstraint.activate([logo.centerXAnchor.constraint(equalTo: sky.centerXAnchor), logo.centerYAnchor.constraint(equalTo: sky.centerYAnchor)])
        curtain = sky
        // the very first start compiles every shader, which an old phone takes its time over; an error lifts the curtain at
        // once (see bootScript), so this is only for a page that hangs
        DispatchQueue.main.asyncAfter(deadline: .now() + 60) { [weak self, weak sky] in if let sky, self?.curtain === sky { self?.raiseCurtain() } }
    }

    private func raiseCurtain() {
        guard let sky = curtain else { return }
        curtain = nil
        UIView.animate(withDuration: 0.3, animations: { sky.alpha = 0 }, completion: { _ in sky.removeFromSuperview() })
    }

    func pauseGame() {
        web?.evaluateJavaScript("dispatchEvent(new Event('hop:pause'))", completionHandler: nil)
    }

    // MARK: - the page

    /// Runs before the game: gives localStorage back what it has lost, then passes every save on to `SaveVault`, and tells
    /// the app when the first frame is drawn.
    private func bootScript() -> WKUserScript {
        let kept = (try? JSONEncoder().encode(saves.values)).flatMap { String(data: $0, encoding: .utf8) } ?? "{}"
        return WKUserScript(source: """
        (() => {
          const tell = (m) => webkit.messageHandlers.hop.postMessage(m), mine = (s, k) => s === localStorage && String(k).startsWith('superhop.');
          const kept = \(kept);
          try { for (const k in kept) if (localStorage.getItem(k) === null) localStorage.setItem(k, kept[k]); } catch (e) { tell({ log: 'no storage: ' + e }); }
          const { setItem, removeItem } = Storage.prototype;
          Storage.prototype.setItem = function (k, v) { if (mine(this, k)) tell({ key: String(k), value: String(v) }); setItem.call(this, k, v); };
          Storage.prototype.removeItem = function (k) { if (mine(this, k)) tell({ key: String(k) }); removeItem.call(this, k); };
          const say = console.error;
          console.error = (...a) => { tell({ log: a.map((x) => (x && x.stack) || String(x)).join(' ') }); say.apply(console, a); };
          window.hopLowPower = \(ProcessInfo.processInfo.isLowPowerModeEnabled);
          let booted = false;
          // whatever goes wrong, the page has its own message for it: let it be seen
          const broke = () => { if (!booted) setTimeout(() => tell({ failed: true }), 300); };
          addEventListener('error', broke); addEventListener('unhandledrejection', broke);
          Object.defineProperty(window, '__hopBooted', {
            get: () => booted,
            set: (v) => { booted = v; requestAnimationFrame(() => requestAnimationFrame(() => tell({ ready: true }))); },
          });
        })();
        """, injectionTime: .atDocumentStart, forMainFrameOnly: true)
    }

    fileprivate func hear(_ message: [String: Any]) {
        if let key = message["key"] as? String { saves.set(key, message["value"] as? String) }
        if let line = message["log"] as? String { log.error("\(line, privacy: .public)") }
        if message["failed"] != nil { raiseCurtain() }
        if message["ready"] != nil {
            raiseCurtain()
            #if DEBUG
            runTestScript()
            #endif
        }
    }

    #if DEBUG
    /// For screenshots and tests on the simulator: HOP_SCRIPT holds JavaScript to run once the game is up.
    private func runTestScript() {
        guard let script = ProcessInfo.processInfo.environment["HOP_SCRIPT"] else { return }
        let phone = ProcessInfo.processInfo
        log.notice("low power: \(phone.isLowPowerModeEnabled, privacy: .public), heat: \(phone.thermalState.rawValue, privacy: .public), screen: \(UIScreen.main.maximumFramesPerSecond, privacy: .public) fps")
        web.callAsyncJavaScript(script, in: nil, in: .page) { [log] result in
            switch result {
            case .success(let value): log.notice("HOP_SCRIPT: \(String(describing: value), privacy: .public)")
            case .failure(let error): log.error("HOP_SCRIPT failed: \(String(describing: error), privacy: .public)")
            }
        }
    }
    #endif
}

/// The page's messages. (A content controller keeps its handler for good; this one holds the screen weakly.)
private final class Ear: NSObject, WKScriptMessageHandler {
    private weak var game: GameViewController?
    init(_ game: GameViewController) { self.game = game }
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        if let body = message.body as? [String: Any] { game?.hear(body) }
    }
}

extension GameViewController: WKNavigationDelegate, WKUIDelegate {
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        let url = action.request.url
        if url?.scheme == GameFiles.scheme { return decisionHandler(.allow) }
        decisionHandler(.cancel) // the game never leaves its page; a link in "Об игре" opens in Safari
        if let url, ["https", "http"].contains(url.scheme ?? "") { UIApplication.shared.open(url) }
    }

    // target="_blank"
    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for action: WKNavigationAction,
                 windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = action.request.url, ["https", "http"].contains(url.scheme ?? "") { UIApplication.shared.open(url) }
        return nil
    }

    // iOS took the page's memory (a heavy app next to it, a long stay in the background): start the game again, the progress is saved
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        log.error("the page was terminated, starting again")
        webView.configuration.userContentController.removeAllUserScripts()
        webView.configuration.userContentController.addUserScript(bootScript())
        dropCurtain()
        webView.load(URLRequest(url: GameFiles.page))
    }
}
