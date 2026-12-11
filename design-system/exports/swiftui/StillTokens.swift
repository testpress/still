// still. design tokens — generated from tokens.json. Do not edit by hand; regenerate.
import SwiftUI

private extension Color {
    init(hex: UInt32, alpha: Double = 1) {
        self.init(.sRGB, red: Double((hex >> 16) & 0xFF) / 255, green: Double((hex >> 8) & 0xFF) / 255, blue: Double(hex & 0xFF) / 255, opacity: alpha)
    }
}

/// Colours for one theme. Inject via Environment; override the accent set per institute with withBrand(_:).
struct StillColors {
    var surface: Color
    var surfaceSecondary: Color
    var surfaceTertiary: Color
    var surfaceAccent: Color
    var surfaceAccentStrong: Color
    var surfaceAccentPressed: Color
    var surfaceRaised: Color
    var surfaceInverse: Color
    var ink: Color
    var inkBody: Color
    var inkSecondary: Color
    var inkTertiary: Color
    var inkDisabled: Color
    var inkInverse: Color
    var accent: Color
    var accentPressed: Color
    var accentInk: Color
    var onAccent: Color
    var borderSubtle: Color
    var borderDefault: Color
    var borderControl: Color
    var borderButton: Color
    var inkButton: Color
    var success: Color
    var successSubtle: Color
    var warning: Color
    var warningSubtle: Color
    var danger: Color
    var dangerSubtle: Color
    var dangerPressed: Color
    var onDanger: Color
    var dangerSubtlePressed: Color
    var review: Color
    var reviewSubtle: Color
    var flameOuter: Color
    var flameMid: Color
    var flameCore: Color
    var highlight: Color
    var onHighlight: Color
    var scrim: Color
    var mediaScrim: Color
    var mediaInk: Color
    var mediaEdge: Color
    var focusRing: Color
    var chart1: Color
    var chart2: Color
    var chart3: Color
    var chart4: Color
    var chart5: Color
    var chart6: Color
    var chartYou: Color
    var chartNeutral: Color
    var chartSeq100: Color
    var chartSeq200: Color
    var chartSeq300: Color
    var chartSeq400: Color
    var chartSeq500: Color
    var chartSeq600: Color
    var chartSeq700: Color
    var chartDivNeg: Color
    var chartDivNegLight: Color
    var chartDivMid: Color
    var chartDivPosLight: Color
    var chartDivPos: Color
    var chartGrid: Color
    var chartAxis: Color
    static let light = StillColors(
        surface: Color(hex: 0xFFFFFF),
        surfaceSecondary: Color(hex: 0xF3F5F8),
        surfaceTertiary: Color(hex: 0xE9EDF2),
        surfaceAccent: Color(hex: 0xEEF4FE),
        surfaceAccentStrong: Color(hex: 0xDAE7FE),
        surfaceAccentPressed: Color(hex: 0xC2D9FF),
        surfaceRaised: Color(hex: 0xFFFFFF),
        surfaceInverse: Color(hex: 0x141A22),
        ink: Color(hex: 0x121821),
        inkBody: Color(hex: 0x121821),
        inkSecondary: Color(hex: 0x485262),
        inkTertiary: Color(hex: 0x646E7E),
        inkDisabled: Color(hex: 0xA2AAB6),
        inkInverse: Color(hex: 0xFFFFFF),
        accent: Color(hex: 0x1F5FD1),
        accentPressed: Color(hex: 0x0449B9),
        accentInk: Color(hex: 0x0042AE),
        onAccent: Color(hex: 0xFFFFFF),
        borderSubtle: Color(hex: 0xE4E8EE),
        borderDefault: Color(hex: 0xCDD4DD),
        borderControl: Color(hex: 0x7D8796),
        borderButton: Color(hex: 0xCDD4DD),
        inkButton: Color(hex: 0x121821),
        success: Color(hex: 0x18794E),
        successSubtle: Color(hex: 0xE6F4EC),
        warning: Color(hex: 0x8A5300),
        warningSubtle: Color(hex: 0xFDF1DC),
        danger: Color(hex: 0xB42318),
        dangerSubtle: Color(hex: 0xFCEBEA),
        dangerPressed: Color(hex: 0x94170F),
        onDanger: Color(hex: 0xFFFFFF),
        dangerSubtlePressed: Color(hex: 0xF8D6D4),
        review: Color(hex: 0x6741B1),
        reviewSubtle: Color(hex: 0xF1EEFE),
        flameOuter: Color(hex: 0xF0590E),
        flameMid: Color(hex: 0xFF9419),
        flameCore: Color(hex: 0xFFD447),
        highlight: Color(hex: 0xF2C41A),
        onHighlight: Color(hex: 0x282109),
        scrim: Color(hex: 0x121821, alpha: 0.4),
        mediaScrim: Color(hex: 0x0A0C10, alpha: 0.72),
        mediaInk: Color(hex: 0xFFFFFF),
        mediaEdge: Color(hex: 0x121821, alpha: 0.06),
        focusRing: Color(hex: 0x1F5FD1),
        chart1: Color(hex: 0x3B6FD8),
        chart2: Color(hex: 0xE8742C),
        chart3: Color(hex: 0x149C8C),
        chart4: Color(hex: 0x7A5BD6),
        chart5: Color(hex: 0xC8509A),
        chart6: Color(hex: 0xC99A06),
        chartYou: Color(hex: 0x1F5FD1),
        chartNeutral: Color(hex: 0xA2AAB6),
        chartSeq100: Color(hex: 0xE6EFFE),
        chartSeq200: Color(hex: 0xBED5FE),
        chartSeq300: Color(hex: 0x8AB5FE),
        chartSeq400: Color(hex: 0x578FF3),
        chartSeq500: Color(hex: 0x376DCD),
        chartSeq600: Color(hex: 0x174BA9),
        chartSeq700: Color(hex: 0x012F81),
        chartDivNeg: Color(hex: 0xE8742C),
        chartDivNegLight: Color(hex: 0xF5B391),
        chartDivMid: Color(hex: 0xE9EDF2),
        chartDivPosLight: Color(hex: 0xA6C5FE),
        chartDivPos: Color(hex: 0x3B6FD8),
        chartGrid: Color(hex: 0xE4E8EE),
        chartAxis: Color(hex: 0xCDD4DD)
    )
    static let dark = StillColors(
        surface: Color(hex: 0x0F1216),
        surfaceSecondary: Color(hex: 0x1A1E24),
        surfaceTertiary: Color(hex: 0x252A31),
        surfaceAccent: Color(hex: 0x1C2D4C),
        surfaceAccentStrong: Color(hex: 0x2D4775),
        surfaceAccentPressed: Color(hex: 0x39578D),
        surfaceRaised: Color(hex: 0x22272E),
        surfaceInverse: Color(hex: 0xE9EDF2),
        ink: Color(hex: 0xEEF1F5),
        inkBody: Color(hex: 0xD9DEE6),
        inkSecondary: Color(hex: 0xB4BCC8),
        inkTertiary: Color(hex: 0x8E97A5),
        inkDisabled: Color(hex: 0x5B6470),
        inkInverse: Color(hex: 0x121821),
        accent: Color(hex: 0x99BFFF),
        accentPressed: Color(hex: 0x7AA2E6),
        accentInk: Color(hex: 0xB8D2FE),
        onAccent: Color(hex: 0x02215B),
        borderSubtle: Color(hex: 0x252A31),
        borderDefault: Color(hex: 0x4B525D),
        borderControl: Color(hex: 0x6B7482),
        borderButton: Color(hex: 0x6B7482),
        inkButton: Color(hex: 0x99BFFF),
        success: Color(hex: 0x6ABE91),
        successSubtle: Color(hex: 0x10271C),
        warning: Color(hex: 0xDFB369),
        warningSubtle: Color(hex: 0x2B2111),
        danger: Color(hex: 0xED887E),
        dangerSubtle: Color(hex: 0x33171A),
        dangerPressed: Color(hex: 0xCE6C63),
        onDanger: Color(hex: 0x360706),
        dangerSubtlePressed: Color(hex: 0x472327),
        review: Color(hex: 0xBCABF1),
        reviewSubtle: Color(hex: 0x292040),
        flameOuter: Color(hex: 0xFF6A1F),
        flameMid: Color(hex: 0xFFA031),
        flameCore: Color(hex: 0xFFDD66),
        highlight: Color(hex: 0xF2C41A),
        onHighlight: Color(hex: 0x282109),
        scrim: Color(hex: 0x000000, alpha: 0.6),
        mediaScrim: Color(hex: 0x0A0C10, alpha: 0.72),
        mediaInk: Color(hex: 0xFFFFFF),
        mediaEdge: Color(hex: 0xFFFFFF, alpha: 0.06),
        focusRing: Color(hex: 0x99BFFF),
        chart1: Color(hex: 0x6C97E8),
        chart2: Color(hex: 0xD97F4E),
        chart3: Color(hex: 0x3AAD9D),
        chart4: Color(hex: 0x9E89F4),
        chart5: Color(hex: 0xBF5A97),
        chart6: Color(hex: 0xB79443),
        chartYou: Color(hex: 0x6597EE),
        chartNeutral: Color(hex: 0x4A515C),
        chartSeq100: Color(hex: 0x081F49),
        chartSeq200: Color(hex: 0x012D7B),
        chartSeq300: Color(hex: 0x1C4898),
        chartSeq400: Color(hex: 0x3866B8),
        chartSeq500: Color(hex: 0x5484DA),
        chartSeq600: Color(hex: 0x75A7FE),
        chartSeq700: Color(hex: 0xB3CFFF),
        chartDivNeg: Color(hex: 0xD97F4E),
        chartDivNegLight: Color(hex: 0x734A35),
        chartDivMid: Color(hex: 0x252A31),
        chartDivPosLight: Color(hex: 0x425579),
        chartDivPos: Color(hex: 0x6C97E8),
        chartGrid: Color(hex: 0x252A31),
        chartAxis: Color(hex: 0x4B525D)
    )
    /// Apply an institute brand: token name -> hex, from brand.json (see exports/brand).
    func withBrand(_ b: [String: String]) -> StillColors {
        func c(_ k: String, _ d: Color) -> Color { guard let h = b[k], let v = UInt32(h.dropFirst(), radix: 16) else { return d }; return Color(hex: v) }
        var o = self
        o.surface = c("surface", surface)
        o.surfaceSecondary = c("surface-secondary", surfaceSecondary)
        o.surfaceTertiary = c("surface-tertiary", surfaceTertiary)
        o.surfaceAccent = c("surface-accent", surfaceAccent)
        o.surfaceAccentStrong = c("surface-accent-strong", surfaceAccentStrong)
        o.surfaceAccentPressed = c("surface-accent-pressed", surfaceAccentPressed)
        o.surfaceRaised = c("surface-raised", surfaceRaised)
        o.surfaceInverse = c("surface-inverse", surfaceInverse)
        o.ink = c("ink", ink)
        o.inkBody = c("ink-body", inkBody)
        o.inkSecondary = c("ink-secondary", inkSecondary)
        o.inkTertiary = c("ink-tertiary", inkTertiary)
        o.inkDisabled = c("ink-disabled", inkDisabled)
        o.inkInverse = c("ink-inverse", inkInverse)
        o.accent = c("accent", accent)
        o.accentPressed = c("accent-pressed", accentPressed)
        o.accentInk = c("accent-ink", accentInk)
        o.onAccent = c("on-accent", onAccent)
        o.borderSubtle = c("border-subtle", borderSubtle)
        o.borderDefault = c("border-default", borderDefault)
        o.borderControl = c("border-control", borderControl)
        o.borderButton = c("border-button", borderButton)
        o.inkButton = c("ink-button", inkButton)
        o.success = c("success", success)
        o.successSubtle = c("success-subtle", successSubtle)
        o.warning = c("warning", warning)
        o.warningSubtle = c("warning-subtle", warningSubtle)
        o.danger = c("danger", danger)
        o.dangerSubtle = c("danger-subtle", dangerSubtle)
        o.dangerPressed = c("danger-pressed", dangerPressed)
        o.onDanger = c("on-danger", onDanger)
        o.dangerSubtlePressed = c("danger-subtle-pressed", dangerSubtlePressed)
        o.review = c("review", review)
        o.reviewSubtle = c("review-subtle", reviewSubtle)
        o.flameOuter = c("flame-outer", flameOuter)
        o.flameMid = c("flame-mid", flameMid)
        o.flameCore = c("flame-core", flameCore)
        o.highlight = c("highlight", highlight)
        o.onHighlight = c("on-highlight", onHighlight)
        o.scrim = c("scrim", scrim)
        o.mediaScrim = c("media-scrim", mediaScrim)
        o.mediaInk = c("media-ink", mediaInk)
        o.mediaEdge = c("media-edge", mediaEdge)
        o.focusRing = c("focus-ring", focusRing)
        o.chart1 = c("chart-1", chart1)
        o.chart2 = c("chart-2", chart2)
        o.chart3 = c("chart-3", chart3)
        o.chart4 = c("chart-4", chart4)
        o.chart5 = c("chart-5", chart5)
        o.chart6 = c("chart-6", chart6)
        o.chartYou = c("chart-you", chartYou)
        o.chartNeutral = c("chart-neutral", chartNeutral)
        o.chartSeq100 = c("chart-seq-100", chartSeq100)
        o.chartSeq200 = c("chart-seq-200", chartSeq200)
        o.chartSeq300 = c("chart-seq-300", chartSeq300)
        o.chartSeq400 = c("chart-seq-400", chartSeq400)
        o.chartSeq500 = c("chart-seq-500", chartSeq500)
        o.chartSeq600 = c("chart-seq-600", chartSeq600)
        o.chartSeq700 = c("chart-seq-700", chartSeq700)
        o.chartDivNeg = c("chart-div-neg", chartDivNeg)
        o.chartDivNegLight = c("chart-div-neg-light", chartDivNegLight)
        o.chartDivMid = c("chart-div-mid", chartDivMid)
        o.chartDivPosLight = c("chart-div-pos-light", chartDivPosLight)
        o.chartDivPos = c("chart-div-pos", chartDivPos)
        o.chartGrid = c("chart-grid", chartGrid)
        o.chartAxis = c("chart-axis", chartAxis)
        return o
    }
}

private struct StillColorsKey: EnvironmentKey { static let defaultValue = StillColors.light }
extension EnvironmentValues {
    var stillColors: StillColors {
        get { self[StillColorsKey.self] }
        set { self[StillColorsKey.self] = newValue }
    }
}

enum StillSpace {
    static let space0: CGFloat = 0.0
    static let space05: CGFloat = 2.0
    static let space1: CGFloat = 4.0
    static let space2: CGFloat = 8.0
    static let space3: CGFloat = 12.0
    static let space4: CGFloat = 16.0
    static let space5: CGFloat = 20.0
    static let space6: CGFloat = 24.0
    static let space8: CGFloat = 32.0
    static let space10: CGFloat = 40.0
    static let space12: CGFloat = 48.0
    static let space16: CGFloat = 64.0
    static let marginScreen: CGFloat = 20.0
}

enum StillRadius {
    static let radiusXs: CGFloat = 4.0
    static let radiusSm: CGFloat = 6.0
    static let radiusMd: CGFloat = 12.0
    static let radiusLg: CGFloat = 14.0
    static let radiusXl: CGFloat = 16.0
    static let radiusFull: CGFloat = 9999.0
}

enum StillStroke {
    static let strokeHairline: CGFloat = 1.0
    static let strokeControl: CGFloat = 1.5
    static let strokeFocus: CGFloat = 2.0
    static let focusOffset: CGFloat = 2.0
}

enum StillSize {
    static let buttonHeight: CGFloat = 48.0
    static let buttonHeightMd: CGFloat = 40.0
    static let buttonMinWidth: CGFloat = 96.0
    static let buttonMinWidthMd: CGFloat = 80.0
    static let ledge: CGFloat = 3.0
}

enum StillIcon {
    static let iconSm: CGFloat = 16.0
    static let iconMd: CGFloat = 20.0
    static let iconLg: CGFloat = 24.0
    static let iconXl: CGFloat = 28.0
}

enum StillDuration {
    static let durationInstant: Double = 0.1
    static let durationRelease: Double = 0.16
    static let durationShort: Double = 0.18
    static let durationMedium: Double = 0.28
    static let durationLong: Double = 0.4
    static let durationExit: Double = 0.2
}

enum StillEasing {
    static func easeStandard(_ duration: Double) -> Animation { .timingCurve(0.2, 0.0, 0.0, 1.0, duration: duration) }
    static func easeEnter(_ duration: Double) -> Animation { .timingCurve(0.05, 0.7, 0.1, 1.0, duration: duration) }
    static func easeExit(_ duration: Double) -> Animation { .timingCurve(0.3, 0.0, 0.8, 0.15, duration: duration) }
}

/// Type scale. Register Satoshi in Info.plist; iOS falls back to system fonts for Indian scripts.
struct StillTextStyle { let size: CGFloat; let lineHeight: CGFloat; let weight: Font.Weight; let tracking: CGFloat
    var font: Font { .custom("Satoshi", size: size).weight(weight) } }
enum StillType {
    static let display = StillTextStyle(size: 40.0, lineHeight: 44.0, weight: .medium, tracking: -0.8)
    static let headline = StillTextStyle(size: 30.0, lineHeight: 36.0, weight: .regular, tracking: -0.45)
    static let titleL = StillTextStyle(size: 22.0, lineHeight: 28.0, weight: .medium, tracking: -0.22)
    static let titleM = StillTextStyle(size: 18.0, lineHeight: 24.0, weight: .medium, tracking: -0.09)
    static let titleS = StillTextStyle(size: 16.0, lineHeight: 22.0, weight: .medium, tracking: 0.0)
    static let item = StillTextStyle(size: 16.0, lineHeight: 22.0, weight: .regular, tracking: 0.0)
    static let bodyL = StillTextStyle(size: 16.0, lineHeight: 24.0, weight: .regular, tracking: 0.0)
    static let body = StillTextStyle(size: 14.0, lineHeight: 20.0, weight: .regular, tracking: 0.0)
    static let bodyS = StillTextStyle(size: 13.0, lineHeight: 18.0, weight: .regular, tracking: 0.0)
    static let labelL = StillTextStyle(size: 16.0, lineHeight: 24.0, weight: .medium, tracking: 0.0)
    static let label = StillTextStyle(size: 14.0, lineHeight: 18.0, weight: .medium, tracking: 0.0)
    static let caption = StillTextStyle(size: 14.0, lineHeight: 18.0, weight: .regular, tracking: 0.0)
    static let labelS = StillTextStyle(size: 12.0, lineHeight: 16.0, weight: .medium, tracking: 0.12)
}
