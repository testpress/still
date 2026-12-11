// still. design tokens — generated from tokens.json. Do not edit by hand; regenerate.
package still.tokens

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/** Colours for one theme. Provide via a CompositionLocal; override the accent set per institute with withBrand(). */
@Immutable
data class StillColors(
    val surface: Color,
    val surfaceSecondary: Color,
    val surfaceTertiary: Color,
    val surfaceAccent: Color,
    val surfaceAccentStrong: Color,
    val surfaceAccentPressed: Color,
    val surfaceRaised: Color,
    val surfaceInverse: Color,
    val ink: Color,
    val inkBody: Color,
    val inkSecondary: Color,
    val inkTertiary: Color,
    val inkDisabled: Color,
    val inkInverse: Color,
    val accent: Color,
    val accentPressed: Color,
    val accentInk: Color,
    val onAccent: Color,
    val borderSubtle: Color,
    val borderDefault: Color,
    val borderControl: Color,
    val borderButton: Color,
    val inkButton: Color,
    val success: Color,
    val successSubtle: Color,
    val warning: Color,
    val warningSubtle: Color,
    val danger: Color,
    val dangerSubtle: Color,
    val dangerPressed: Color,
    val onDanger: Color,
    val dangerSubtlePressed: Color,
    val review: Color,
    val reviewSubtle: Color,
    val flameOuter: Color,
    val flameMid: Color,
    val flameCore: Color,
    val highlight: Color,
    val onHighlight: Color,
    val scrim: Color,
    val mediaScrim: Color,
    val mediaInk: Color,
    val mediaEdge: Color,
    val focusRing: Color,
    val chart1: Color,
    val chart2: Color,
    val chart3: Color,
    val chart4: Color,
    val chart5: Color,
    val chart6: Color,
    val chartYou: Color,
    val chartNeutral: Color,
    val chartSeq100: Color,
    val chartSeq200: Color,
    val chartSeq300: Color,
    val chartSeq400: Color,
    val chartSeq500: Color,
    val chartSeq600: Color,
    val chartSeq700: Color,
    val chartDivNeg: Color,
    val chartDivNegLight: Color,
    val chartDivMid: Color,
    val chartDivPosLight: Color,
    val chartDivPos: Color,
    val chartGrid: Color,
    val chartAxis: Color,
) {
    /** Apply an institute brand: token name -> hex, from brand.json (see exports/brand). */
    fun withBrand(b: Map<String, String>): StillColors {
        fun c(k: String, d: Color) = b[k]?.let { Color(android.graphics.Color.parseColor(it)) } ?: d
        return StillColors(c("surface", surface), c("surface-secondary", surfaceSecondary), c("surface-tertiary", surfaceTertiary), c("surface-accent", surfaceAccent), c("surface-accent-strong", surfaceAccentStrong), c("surface-accent-pressed", surfaceAccentPressed), c("surface-raised", surfaceRaised), c("surface-inverse", surfaceInverse), c("ink", ink), c("ink-body", inkBody), c("ink-secondary", inkSecondary), c("ink-tertiary", inkTertiary), c("ink-disabled", inkDisabled), c("ink-inverse", inkInverse), c("accent", accent), c("accent-pressed", accentPressed), c("accent-ink", accentInk), c("on-accent", onAccent), c("border-subtle", borderSubtle), c("border-default", borderDefault), c("border-control", borderControl), c("border-button", borderButton), c("ink-button", inkButton), c("success", success), c("success-subtle", successSubtle), c("warning", warning), c("warning-subtle", warningSubtle), c("danger", danger), c("danger-subtle", dangerSubtle), c("danger-pressed", dangerPressed), c("on-danger", onDanger), c("danger-subtle-pressed", dangerSubtlePressed), c("review", review), c("review-subtle", reviewSubtle), c("flame-outer", flameOuter), c("flame-mid", flameMid), c("flame-core", flameCore), c("highlight", highlight), c("on-highlight", onHighlight), c("scrim", scrim), c("media-scrim", mediaScrim), c("media-ink", mediaInk), c("media-edge", mediaEdge), c("focus-ring", focusRing), c("chart-1", chart1), c("chart-2", chart2), c("chart-3", chart3), c("chart-4", chart4), c("chart-5", chart5), c("chart-6", chart6), c("chart-you", chartYou), c("chart-neutral", chartNeutral), c("chart-seq-100", chartSeq100), c("chart-seq-200", chartSeq200), c("chart-seq-300", chartSeq300), c("chart-seq-400", chartSeq400), c("chart-seq-500", chartSeq500), c("chart-seq-600", chartSeq600), c("chart-seq-700", chartSeq700), c("chart-div-neg", chartDivNeg), c("chart-div-neg-light", chartDivNegLight), c("chart-div-mid", chartDivMid), c("chart-div-pos-light", chartDivPosLight), c("chart-div-pos", chartDivPos), c("chart-grid", chartGrid), c("chart-axis", chartAxis))
    }
    companion object {
        val Light = StillColors(
            surface = Color(0xFFFFFFFF),
            surfaceSecondary = Color(0xFFF3F5F8),
            surfaceTertiary = Color(0xFFE9EDF2),
            surfaceAccent = Color(0xFFEEF4FE),
            surfaceAccentStrong = Color(0xFFDAE7FE),
            surfaceAccentPressed = Color(0xFFC2D9FF),
            surfaceRaised = Color(0xFFFFFFFF),
            surfaceInverse = Color(0xFF141A22),
            ink = Color(0xFF121821),
            inkBody = Color(0xFF121821),
            inkSecondary = Color(0xFF485262),
            inkTertiary = Color(0xFF646E7E),
            inkDisabled = Color(0xFFA2AAB6),
            inkInverse = Color(0xFFFFFFFF),
            accent = Color(0xFF1F5FD1),
            accentPressed = Color(0xFF0449B9),
            accentInk = Color(0xFF0042AE),
            onAccent = Color(0xFFFFFFFF),
            borderSubtle = Color(0xFFE4E8EE),
            borderDefault = Color(0xFFCDD4DD),
            borderControl = Color(0xFF7D8796),
            borderButton = Color(0xFFCDD4DD),
            inkButton = Color(0xFF121821),
            success = Color(0xFF18794E),
            successSubtle = Color(0xFFE6F4EC),
            warning = Color(0xFF8A5300),
            warningSubtle = Color(0xFFFDF1DC),
            danger = Color(0xFFB42318),
            dangerSubtle = Color(0xFFFCEBEA),
            dangerPressed = Color(0xFF94170F),
            onDanger = Color(0xFFFFFFFF),
            dangerSubtlePressed = Color(0xFFF8D6D4),
            review = Color(0xFF6741B1),
            reviewSubtle = Color(0xFFF1EEFE),
            flameOuter = Color(0xFFF0590E),
            flameMid = Color(0xFFFF9419),
            flameCore = Color(0xFFFFD447),
            highlight = Color(0xFFF2C41A),
            onHighlight = Color(0xFF282109),
            scrim = Color(0x66121821),
            mediaScrim = Color(0xB80A0C10),
            mediaInk = Color(0xFFFFFFFF),
            mediaEdge = Color(0x0F121821),
            focusRing = Color(0xFF1F5FD1),
            chart1 = Color(0xFF3B6FD8),
            chart2 = Color(0xFFE8742C),
            chart3 = Color(0xFF149C8C),
            chart4 = Color(0xFF7A5BD6),
            chart5 = Color(0xFFC8509A),
            chart6 = Color(0xFFC99A06),
            chartYou = Color(0xFF1F5FD1),
            chartNeutral = Color(0xFFA2AAB6),
            chartSeq100 = Color(0xFFE6EFFE),
            chartSeq200 = Color(0xFFBED5FE),
            chartSeq300 = Color(0xFF8AB5FE),
            chartSeq400 = Color(0xFF578FF3),
            chartSeq500 = Color(0xFF376DCD),
            chartSeq600 = Color(0xFF174BA9),
            chartSeq700 = Color(0xFF012F81),
            chartDivNeg = Color(0xFFE8742C),
            chartDivNegLight = Color(0xFFF5B391),
            chartDivMid = Color(0xFFE9EDF2),
            chartDivPosLight = Color(0xFFA6C5FE),
            chartDivPos = Color(0xFF3B6FD8),
            chartGrid = Color(0xFFE4E8EE),
            chartAxis = Color(0xFFCDD4DD),
        )
        val Dark = StillColors(
            surface = Color(0xFF0F1216),
            surfaceSecondary = Color(0xFF1A1E24),
            surfaceTertiary = Color(0xFF252A31),
            surfaceAccent = Color(0xFF1C2D4C),
            surfaceAccentStrong = Color(0xFF2D4775),
            surfaceAccentPressed = Color(0xFF39578D),
            surfaceRaised = Color(0xFF22272E),
            surfaceInverse = Color(0xFFE9EDF2),
            ink = Color(0xFFEEF1F5),
            inkBody = Color(0xFFD9DEE6),
            inkSecondary = Color(0xFFB4BCC8),
            inkTertiary = Color(0xFF8E97A5),
            inkDisabled = Color(0xFF5B6470),
            inkInverse = Color(0xFF121821),
            accent = Color(0xFF99BFFF),
            accentPressed = Color(0xFF7AA2E6),
            accentInk = Color(0xFFB8D2FE),
            onAccent = Color(0xFF02215B),
            borderSubtle = Color(0xFF252A31),
            borderDefault = Color(0xFF4B525D),
            borderControl = Color(0xFF6B7482),
            borderButton = Color(0xFF6B7482),
            inkButton = Color(0xFF99BFFF),
            success = Color(0xFF6ABE91),
            successSubtle = Color(0xFF10271C),
            warning = Color(0xFFDFB369),
            warningSubtle = Color(0xFF2B2111),
            danger = Color(0xFFED887E),
            dangerSubtle = Color(0xFF33171A),
            dangerPressed = Color(0xFFCE6C63),
            onDanger = Color(0xFF360706),
            dangerSubtlePressed = Color(0xFF472327),
            review = Color(0xFFBCABF1),
            reviewSubtle = Color(0xFF292040),
            flameOuter = Color(0xFFFF6A1F),
            flameMid = Color(0xFFFFA031),
            flameCore = Color(0xFFFFDD66),
            highlight = Color(0xFFF2C41A),
            onHighlight = Color(0xFF282109),
            scrim = Color(0x99000000),
            mediaScrim = Color(0xB80A0C10),
            mediaInk = Color(0xFFFFFFFF),
            mediaEdge = Color(0x0FFFFFFF),
            focusRing = Color(0xFF99BFFF),
            chart1 = Color(0xFF6C97E8),
            chart2 = Color(0xFFD97F4E),
            chart3 = Color(0xFF3AAD9D),
            chart4 = Color(0xFF9E89F4),
            chart5 = Color(0xFFBF5A97),
            chart6 = Color(0xFFB79443),
            chartYou = Color(0xFF6597EE),
            chartNeutral = Color(0xFF4A515C),
            chartSeq100 = Color(0xFF081F49),
            chartSeq200 = Color(0xFF012D7B),
            chartSeq300 = Color(0xFF1C4898),
            chartSeq400 = Color(0xFF3866B8),
            chartSeq500 = Color(0xFF5484DA),
            chartSeq600 = Color(0xFF75A7FE),
            chartSeq700 = Color(0xFFB3CFFF),
            chartDivNeg = Color(0xFFD97F4E),
            chartDivNegLight = Color(0xFF734A35),
            chartDivMid = Color(0xFF252A31),
            chartDivPosLight = Color(0xFF425579),
            chartDivPos = Color(0xFF6C97E8),
            chartGrid = Color(0xFF252A31),
            chartAxis = Color(0xFF4B525D),
        )
    }
}

val LocalStillColors = androidx.compose.runtime.staticCompositionLocalOf { StillColors.Light }

object StillSpace {
    val space0 = 0.dp
    val space05 = 2.dp
    val space1 = 4.dp
    val space2 = 8.dp
    val space3 = 12.dp
    val space4 = 16.dp
    val space5 = 20.dp
    val space6 = 24.dp
    val space8 = 32.dp
    val space10 = 40.dp
    val space12 = 48.dp
    val space16 = 64.dp
    val marginScreen = 20.dp
}

object StillRadius {
    val radiusXs = 4.dp
    val radiusSm = 6.dp
    val radiusMd = 12.dp
    val radiusLg = 14.dp
    val radiusXl = 16.dp
    val radiusFull = 9999.dp
}

object StillStroke {
    val strokeHairline = 1.dp
    val strokeControl = 1.5f.dp
    val strokeFocus = 2.dp
    val focusOffset = 2.dp
}

object StillSize {
    val buttonHeight = 48.dp
    val buttonHeightMd = 40.dp
    val buttonMinWidth = 96.dp
    val buttonMinWidthMd = 80.dp
    val ledge = 3.dp
}

object StillIcon {
    val iconSm = 16.dp
    val iconMd = 20.dp
    val iconLg = 24.dp
    val iconXl = 28.dp
}

object StillDuration {
    val durationInstant = 100
    val durationRelease = 160
    val durationShort = 180
    val durationMedium = 280
    val durationLong = 400
    val durationExit = 200
}

object StillEasing {
    val easeStandard = CubicBezierEasing(0.2f, 0.0f, 0.0f, 1.0f)
    val easeEnter = CubicBezierEasing(0.05f, 0.7f, 0.1f, 1.0f)
    val easeExit = CubicBezierEasing(0.3f, 0.0f, 0.8f, 0.15f)
}

/** Type scale. Set fontFamily to Satoshi (with Noto Sans fallbacks for Indian scripts) in your FontFamily. */
object StillType {
    val display = TextStyle(fontSize = 40.sp, lineHeight = 44.sp, fontWeight = FontWeight.W500, letterSpacing = -0.8.sp)
    val headline = TextStyle(fontSize = 30.sp, lineHeight = 36.sp, fontWeight = FontWeight.W400, letterSpacing = -0.45.sp)
    val titleL = TextStyle(fontSize = 22.sp, lineHeight = 28.sp, fontWeight = FontWeight.W500, letterSpacing = -0.22.sp)
    val titleM = TextStyle(fontSize = 18.sp, lineHeight = 24.sp, fontWeight = FontWeight.W500, letterSpacing = -0.09.sp)
    val titleS = TextStyle(fontSize = 16.sp, lineHeight = 22.sp, fontWeight = FontWeight.W500, letterSpacing = 0.0.sp)
    val item = TextStyle(fontSize = 16.sp, lineHeight = 22.sp, fontWeight = FontWeight.W400, letterSpacing = 0.0.sp)
    val bodyL = TextStyle(fontSize = 16.sp, lineHeight = 24.sp, fontWeight = FontWeight.W400, letterSpacing = 0.0.sp)
    val body = TextStyle(fontSize = 14.sp, lineHeight = 20.sp, fontWeight = FontWeight.W400, letterSpacing = 0.0.sp)
    val bodyS = TextStyle(fontSize = 13.sp, lineHeight = 18.sp, fontWeight = FontWeight.W400, letterSpacing = 0.0.sp)
    val labelL = TextStyle(fontSize = 16.sp, lineHeight = 24.sp, fontWeight = FontWeight.W500, letterSpacing = 0.0.sp)
    val label = TextStyle(fontSize = 14.sp, lineHeight = 18.sp, fontWeight = FontWeight.W500, letterSpacing = 0.0.sp)
    val caption = TextStyle(fontSize = 14.sp, lineHeight = 18.sp, fontWeight = FontWeight.W400, letterSpacing = 0.0.sp)
    val labelS = TextStyle(fontSize = 12.sp, lineHeight = 16.sp, fontWeight = FontWeight.W500, letterSpacing = 0.12.sp)
}
