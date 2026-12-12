import UniformTypeIdentifiers
import WebKit

/// Serves the game's files (the app's Web folder, packed by build-web.mjs) to its page as superhop://game/…
/// A scheme of its own gives the page a real origin: scripts load as modules, the models load with fetch, the progress
/// stays in localStorage and the friends' rooms have WebCrypto, none of which a file:// page gets.
final class GameFiles: NSObject, WKURLSchemeHandler {
    static let scheme = "superhop"
    static let page = URL(string: "superhop://game/index.html")!

    private let root = Bundle.main.bundleURL.appendingPathComponent("Web", isDirectory: true).standardizedFileURL
    private let queue = DispatchQueue(label: "app.promobile.superhop.files", qos: .userInitiated, attributes: .concurrent)
    private var live = Set<ObjectIdentifier>() // the requests still wanted; only on the main thread

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return task.didFailWithError(URLError(.badURL)) }
        let id = ObjectIdentifier(task)
        live.insert(id)
        let file = root.appendingPathComponent(url.path).standardizedFileURL
        let inside = file.path.hasPrefix(root.path + "/")
        queue.async {
            let data = inside ? try? Data(contentsOf: file, options: .mappedIfSafe) : nil
            DispatchQueue.main.async {
                guard self.live.remove(id) != nil else { return } // stopped meanwhile: the task must not be touched
                let headers = ["Content-Type": Self.mime(file.pathExtension), "Content-Length": String(data?.count ?? 0), "Cache-Control": "no-cache"]
                guard let response = HTTPURLResponse(url: url, statusCode: data == nil ? 404 : 200, httpVersion: "HTTP/1.1", headerFields: headers) else {
                    return task.didFailWithError(URLError(.badServerResponse))
                }
                task.didReceive(response)
                task.didReceive(data ?? Data())
                task.didFinish()
            }
        }
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {
        live.remove(ObjectIdentifier(task))
    }

    private static func mime(_ ext: String) -> String {
        switch ext {
        case "html": return "text/html; charset=utf-8"
        case "js": return "text/javascript; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "txt": return "text/plain; charset=utf-8"
        case "glb": return "model/gltf-binary"
        case "woff2": return "font/woff2"
        default: return UTType(filenameExtension: ext)?.preferredMIMEType ?? "application/octet-stream"
        }
    }
}
