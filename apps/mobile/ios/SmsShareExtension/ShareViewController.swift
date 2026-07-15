import UIKit
import UniformTypeIdentifiers

/// Lets a user long-press a bank SMS in Messages.app and share it straight
/// into eBalance. No UI of its own by design — it writes the shared text to
/// the App Group container the host app also has access to, then hands off
/// to the host app via a deep link (see AppDelegate's openURL handling and
/// SmsPasteScreen, which reads the pending payload on foreground). This
/// avoids duplicating networking/auth logic in a second extension binary.
class ShareViewController: UIViewController {
  private let appGroupId = "group.com.ebalance.shared"
  private let pendingTextKey = "pendingSmsText"
  private let pendingTimestampKey = "pendingSmsTimestamp"

  override func viewDidLoad() {
    super.viewDidLoad()
    view.backgroundColor = .systemBackground
    extractSharedText()
  }

  private func extractSharedText() {
    guard
      let item = extensionContext?.inputItems.first as? NSExtensionItem,
      let provider = item.attachments?.first
    else {
      completeAndReturn(handled: false)
      return
    }

    if provider.hasItemConformingToTypeIdentifier(UTType.plainText.identifier) {
      provider.loadItem(forTypeIdentifier: UTType.plainText.identifier, options: nil) { [weak self] text, _ in
        DispatchQueue.main.async {
          self?.handleSharedText(text as? String)
        }
      }
    } else {
      completeAndReturn(handled: false)
    }
  }

  private func handleSharedText(_ text: String?) {
    guard let text, !text.isEmpty else {
      completeAndReturn(handled: false)
      return
    }

    let defaults = UserDefaults(suiteName: appGroupId)
    defaults?.set(text, forKey: pendingTextKey)
    defaults?.set(Date().timeIntervalSince1970 * 1000, forKey: pendingTimestampKey)
    defaults?.synchronize()

    completeAndReturn(handled: true)
  }

  private func completeAndReturn(handled: Bool) {
    guard handled, let url = URL(string: "ebalance://sms-paste?fromShare=true") else {
      extensionContext?.completeRequest(returningItems: nil)
      return
    }

    // NSExtensionContext.open is the supported API for a share extension to
    // ask the system to open a URL in its host app.
    extensionContext?.open(url) { [weak self] _ in
      self?.extensionContext?.completeRequest(returningItems: nil)
    }
  }
}
