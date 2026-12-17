// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "CapacitorKiwi",
    platforms: [.iOS(.v16)],
    products: [
        .library(
            name: "CapacitorKiwi",
            targets: ["CapacitorKiwiPlugin"])
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor.git", from: "9.0.0")
    ],
    targets: [
        .target(
            name: "CapacitorKiwiPlugin",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor")
            ],
            path: "ios/Sources/CapacitorKiwiPlugin"),
        .testTarget(
            name: "CapacitorKiwiPluginTests",
            dependencies: ["CapacitorKiwiPlugin"],
            path: "ios/Tests/CapacitorKiwiPluginTests")
    ]
)