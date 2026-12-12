import Foundation

/// A copy of the player's progress in the app's own files. The game keeps it in the page's localStorage, which iOS may
/// clear when the phone runs out of space and which a backup does not bring back for sure; this file is in the backup,
/// and what localStorage has lost comes back from it before the page starts (see `GameViewController.bootScript`).
final class SaveVault {
    private let file: URL
    private let queue = DispatchQueue(label: "app.promobile.superhop.save", qos: .utility)
    private(set) var values: [String: String]
    private var pending: DispatchWorkItem?

    init() {
        let folder = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        file = folder.appendingPathComponent("progress.json")
        values = (try? JSONDecoder().decode([String: String].self, from: Data(contentsOf: file))) ?? [:]
    }

    /// nil removes the key. The game saves often (every badge), so the file is written once things settle.
    func set(_ key: String, _ value: String?) {
        guard values[key] != value else { return }
        values[key] = value
        pending?.cancel()
        let work = DispatchWorkItem { [weak self] in self?.flush() }
        pending = work
        DispatchQueue.main.asyncAfter(deadline: .now() + 1, execute: work)
    }

    func flush() {
        guard let work = pending else { return }
        work.cancel()
        pending = nil
        guard let data = try? JSONEncoder().encode(values) else { return }
        let file = file
        queue.async { try? data.write(to: file, options: .atomic) }
    }
}
