import Foundation

@objc public class CapacitorKiwi: NSObject {
    @objc public func echo(_ value: String) -> String {
        print(value)
        return value
    }
}
