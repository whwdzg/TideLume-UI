// TideLume UI 0.1.0 · generated from tokens/*.tokens.json (DTCG) — do not edit.
// Regenerate with: node tokens/build.mjs
package io.tidelume.ui.tokens

import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/** Platform-native face of the shared DTCG tokens. */
object TideLumeTokens {
    object Light {
        object Color {
            val black: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF000000)
            val white: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFFFFF)
            object Accent {
                val default: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0D6776)
                val focusHalo: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x5231C1CD)
                val focusRing: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF12A3B2)
                val hover: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF125360)
                val lume: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFCB4D)
                val lumeOn: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF091B26)
                val lumeStrong: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFF58A18)
                val onAccent: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFFFFF)
                val pressed: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF14454F)
                val soft: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD0F4F7)
                val softStrong: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFA6EAF0)
                val subtleText: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF125360)
            }
            object Action {
                object Accent {
                    val bg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xE00D6776)
                    val fg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFFFFF)
                    val hover: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xEB125360)
                    val pressed: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xF214454F)
                }
                object Danger {
                    val bg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xE0C92F35)
                    val fg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFFFFF)
                    val hover: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xEBA8242D)
                    val pressed: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xF28A2029)
                }
                object Lume {
                    val bg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xE0FFCB4D)
                    val fg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF091B26)
                    val hover: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xEBFFE08A)
                    val pressed: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xF0FFB02E)
                }
            }
            object Avatar {
                val bg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD0F4F7)
                val fg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF125360)
            }
            object Bg {
                val canvas: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFF1F7FA)
                val deep: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD5E2EA)
                val inverse: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF091B26)
                val subtle: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFE7F0F5)
            }
            object Border {
                val default: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x290F3244)
                val focus: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0A8291)
                val strong: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x4D0F3244)
                val subtle: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x170F3244)
            }
            object Glass {
                val border: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xE6FFFFFF)
                val fallback: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFEDF6FA)
                val fill: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xD4F4FAFD)
                val highlight: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xF2FFFFFF)
                val sheen: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x4DA6EAF0)
                val sheenWarm: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x38FFE08A)
                val stroke: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x1F184457)
                val strong: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xEBF8FCFF)
                val subtle: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xB8F1F9FD)
            }
            object Green {
                val v100: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD2F7E1)
                val v200: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFA8EEC5)
                val v300: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF72DFA5)
                val v400: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF3BC986)
                val v50: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFEDFCF3)
                val v500: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF1DAE70)
                val v600: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0F8C5B)
                val v700: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0B7050)
                val v800: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0B5942)
                val v900: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0A4938)
            }
            object Lume {
                val v100: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFEFC1)
                val v200: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFE08A)
                val v300: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFCB4D)
                val v400: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFB02E)
                val v50: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFF8E7)
                val v500: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFF58A18)
                val v600: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD9690C)
                val v700: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFB54E0D)
                val v800: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF933D12)
                val v900: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF793413)
            }
            object Neutral {
                val v0: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFFFFF)
                val v100: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFE7F0F5)
                val v1000: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF040D14)
                val v200: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD5E2EA)
                val v25: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFF8FBFD)
                val v300: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFB9CCD8)
                val v400: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF8EA7B6)
                val v50: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFF1F7FA)
                val v500: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF668292)
                val v600: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF4C6676)
                val v700: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF36505F)
                val v800: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF203948)
                val v900: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF112A39)
                val v950: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF091B26)
            }
            object Overlay {
                val scrim: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x73071B26)
            }
            object Red {
                val v100: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFE0E0)
                val v200: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFC6C6)
                val v300: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFF9F9F)
                val v400: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFF6B6B)
                val v50: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFF1F1)
                val v500: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFEA4646)
                val v600: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFC92F35)
                val v700: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFA8242D)
                val v800: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF8A2029)
                val v900: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF721F28)
            }
            object Selection {
                val bg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFA6EAF0)
                val fg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF091B26)
            }
            object Status {
                val danger: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFC92F35)
                val dangerSoft: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFE0E0)
                val dangerText: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF8A2029)
                val info: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0D6776)
                val infoSoft: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD0F4F7)
                val infoText: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF125360)
                val success: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0F8C5B)
                val successSoft: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD2F7E1)
                val successText: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0B5942)
                val warning: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFB54E0D)
                val warningSoft: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFEFC1)
                val warningText: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF933D12)
            }
            object Surface {
                val default: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFFFFF)
                val hover: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x0F0C2331)
                val inverse: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF091B26)
                val inverseText: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFFFFF)
                val media: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF040D14)
                val pressed: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x1A0C2331)
                val raised: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFFFFF)
                val sunken: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFEAF2F6)
            }
            object Text {
                val disabled: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF879CAA)
                val inverse: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFFFFF)
                val inverseSecondary: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFC6D8E3)
                val link: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0D6776)
                val onAccent: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFFFFF)
                val onLume: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF091B26)
                val primary: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF091B26)
                val secondary: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF36505F)
                val tertiary: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF577182)
            }
            object Tide {
                val v100: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD0F4F7)
                val v200: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFA6EAF0)
                val v300: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF6CD9E2)
                val v400: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF31C1CD)
                val v50: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFECFAFC)
                val v500: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF12A3B2)
                val v600: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0A8291)
                val v700: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0D6776)
                val v800: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF125360)
                val v900: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF14454F)
                val v950: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF082B34)
            }
        }
        object Shadow {
            val card: String = "0 16px 36px -24px rgba(7, 35, 51, 0.32), 0 2px 6px rgba(7, 35, 51, 0.05)"
            val control: String = "0 10px 24px -12px rgba(7, 35, 51, 0.42), 0 2px 5px -1px rgba(7, 35, 51, 0.12)"
            val glass: String = "0 28px 56px -20px rgba(7, 35, 51, 0.36), 0 8px 18px -8px rgba(7, 35, 51, 0.18)"
            val glow: String = "0 0 0 4px rgba(49, 193, 205, 0.22), 0 10px 30px -10px rgba(13, 103, 118, 0.48)"
            val overlay: String = "0 40px 96px -28px rgba(5, 27, 40, 0.52), 0 12px 28px -14px rgba(5, 27, 40, 0.24)"
        }
    }

    object Dark {
        object Color {
            val black: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF000000)
            val white: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFFFFF)
            object Accent {
                val default: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF6CD9E2)
                val focusHalo: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x476CD9E2)
                val focusRing: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF6CD9E2)
                val hover: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFA6EAF0)
                val lume: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFCB4D)
                val lumeOn: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF1E1605)
                val lumeStrong: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFE08A)
                val onAccent: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF042A30)
                val pressed: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD0F4F7)
                val soft: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0D3B47)
                val softStrong: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF145564)
                val subtleText: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFA6EAF0)
            }
            object Action {
                object Accent {
                    val bg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xDB6CD9E2)
                    val fg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF042A30)
                    val hover: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xE6A6EAF0)
                    val pressed: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xF0D0F4F7)
                }
                object Danger {
                    val bg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xD6FF9F9F)
                    val fg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF2A090C)
                    val hover: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xE0FFC6C6)
                    val pressed: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xEBFFE0E0)
                }
                object Lume {
                    val bg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xDBFFCB4D)
                    val fg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF1E1605)
                    val hover: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xE6FFE08A)
                    val pressed: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xEBFFB02E)
                }
            }
            object Avatar {
                val bg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF123D48)
                val fg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFA6EAF0)
            }
            object Bg {
                val canvas: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF07131C)
                val deep: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF040D14)
                val inverse: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFEAF4F8)
                val subtle: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0A1C28)
            }
            object Border {
                val default: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x2EB6D6E8)
                val focus: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF6CD9E2)
                val strong: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x57B6D6E8)
                val subtle: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x1AB6D6E8)
            }
            object Glass {
                val border: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x3DB6EEF7)
                val fallback: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF102530)
                val fill: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xD6102733)
                val highlight: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x2ED0F4F7)
                val sheen: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x386CD9E2)
                val sheenWarm: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x24FFCB4D)
                val stroke: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x24B6EEF7)
                val strong: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xEB152F3D)
                val subtle: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xB80C202B)
            }
            object Green {
                val v100: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD2F7E1)
                val v200: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFA8EEC5)
                val v300: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF72DFA5)
                val v400: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF3BC986)
                val v50: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFEDFCF3)
                val v500: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF1DAE70)
                val v600: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0F8C5B)
                val v700: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0B7050)
                val v800: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0B5942)
                val v900: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0A4938)
            }
            object Lume {
                val v100: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFEFC1)
                val v200: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFE08A)
                val v300: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFCB4D)
                val v400: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFB02E)
                val v50: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFF8E7)
                val v500: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFF58A18)
                val v600: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD9690C)
                val v700: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFB54E0D)
                val v800: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF933D12)
                val v900: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF793413)
            }
            object Neutral {
                val v0: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFFFFF)
                val v100: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFE7F0F5)
                val v1000: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF040D14)
                val v200: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD5E2EA)
                val v25: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFF8FBFD)
                val v300: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFB9CCD8)
                val v400: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF8EA7B6)
                val v50: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFF1F7FA)
                val v500: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF668292)
                val v600: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF4C6676)
                val v700: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF36505F)
                val v800: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF203948)
                val v900: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF112A39)
                val v950: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF091B26)
            }
            object Overlay {
                val scrim: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xB802090E)
            }
            object Red {
                val v100: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFE0E0)
                val v200: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFC6C6)
                val v300: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFF9F9F)
                val v400: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFF6B6B)
                val v50: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFF1F1)
                val v500: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFEA4646)
                val v600: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFC92F35)
                val v700: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFA8242D)
                val v800: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF8A2029)
                val v900: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF721F28)
            }
            object Selection {
                val bg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF175665)
                val fg: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFFFFF)
            }
            object Status {
                val danger: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFF9F9F)
                val dangerSoft: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF451B20)
                val dangerText: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFC6C6)
                val info: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF6CD9E2)
                val infoSoft: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0D3B47)
                val infoText: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFA6EAF0)
                val success: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF72DFA5)
                val successSoft: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0D3A2C)
                val successText: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF8DEABB)
                val warning: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFCB4D)
                val warningSoft: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF40300A)
                val warningText: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFFFE08A)
            }
            object Surface {
                val default: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0D1F2B)
                val hover: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x0FFFFFFF)
                val inverse: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFEAF4F8)
                val inverseText: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF07131C)
                val media: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF03090E)
                val pressed: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0x1AFFFFFF)
                val raised: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF112733)
                val sunken: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF081720)
            }
            object Text {
                val disabled: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF597486)
                val inverse: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF07131C)
                val inverseSecondary: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF36515F)
                val link: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF6CD9E2)
                val onAccent: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF042A30)
                val onLume: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF1E1605)
                val primary: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFF1F8FC)
                val secondary: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFBCD0DD)
                val tertiary: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF8CA7B9)
            }
            object Tide {
                val v100: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFD0F4F7)
                val v200: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFA6EAF0)
                val v300: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF6CD9E2)
                val v400: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF31C1CD)
                val v50: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFFECFAFC)
                val v500: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF12A3B2)
                val v600: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0A8291)
                val v700: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF0D6776)
                val v800: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF125360)
                val v900: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF14454F)
                val v950: androidx.compose.ui.graphics.Color = androidx.compose.ui.graphics.Color(0xFF082B34)
            }
        }
        object Shadow {
            val card: String = "0 18px 44px -26px rgba(0, 0, 0, 0.72), 0 2px 8px rgba(0, 0, 0, 0.24)"
            val control: String = "0 12px 28px -10px rgba(0, 0, 0, 0.6), 0 0 22px -12px rgba(55, 209, 223, 0.36)"
            val glass: String = "0 32px 64px -20px rgba(0, 0, 0, 0.72), 0 6px 18px rgba(0, 0, 0, 0.36), 0 0 44px -20px rgba(55, 209, 223, 0.36)"
            val glow: String = "0 0 0 4px rgba(108, 217, 226, 0.22), 0 12px 34px -10px rgba(42, 189, 204, 0.44)"
            val overlay: String = "0 48px 112px -28px rgba(0, 0, 0, 0.78), 0 14px 36px -16px rgba(0, 0, 0, 0.5)"
        }
    }

    object Shared {
        object Blur {
            val overlay: androidx.compose.ui.unit.Dp = 6.dp
            object Glass {
                val lg: androidx.compose.ui.unit.Dp = 36.dp
                val md: androidx.compose.ui.unit.Dp = 24.dp
                val sm: androidx.compose.ui.unit.Dp = 16.dp
            }
        }
        object Border {
            val accent: androidx.compose.ui.unit.Dp = 3.dp
            val hairline: androidx.compose.ui.unit.Dp = 1.dp
            val thick: androidx.compose.ui.unit.Dp = 2.dp
        }
        object Breakpoint {
            val lg: androidx.compose.ui.unit.Dp = 1024.dp
            val md: androidx.compose.ui.unit.Dp = 768.dp
            val sm: androidx.compose.ui.unit.Dp = 640.dp
            val v2xl: androidx.compose.ui.unit.Dp = 1536.dp
            val xl: androidx.compose.ui.unit.Dp = 1280.dp
            val xs: androidx.compose.ui.unit.Dp = 480.dp
        }
        object Component {
            object Avatar {
                object Size {
                    val lg: androidx.compose.ui.unit.Dp = 48.dp
                    val md: androidx.compose.ui.unit.Dp = 40.dp
                    val sm: androidx.compose.ui.unit.Dp = 32.dp
                }
            }
            object Badge {
                object Height {
                    val md: androidx.compose.ui.unit.Dp = 24.dp
                    val sm: androidx.compose.ui.unit.Dp = 20.dp
                }
                object PaddingX {
                    val md: androidx.compose.ui.unit.Dp = 10.dp
                    val sm: androidx.compose.ui.unit.Dp = 8.dp
                }
            }
            object Button {
                val radius: androidx.compose.ui.unit.Dp = 999.dp
                object Gap {
                    val lg: androidx.compose.ui.unit.Dp = 10.dp
                    val md: androidx.compose.ui.unit.Dp = 8.dp
                    val sm: androidx.compose.ui.unit.Dp = 6.dp
                    val xs: androidx.compose.ui.unit.Dp = 4.dp
                }
                object Height {
                    val lg: androidx.compose.ui.unit.Dp = 48.dp
                    val md: androidx.compose.ui.unit.Dp = 40.dp
                    val sm: androidx.compose.ui.unit.Dp = 32.dp
                    val xs: androidx.compose.ui.unit.Dp = 28.dp
                }
                object IconSize {
                    val lg: androidx.compose.ui.unit.Dp = 20.dp
                    val md: androidx.compose.ui.unit.Dp = 18.dp
                    val sm: androidx.compose.ui.unit.Dp = 16.dp
                }
                object PaddingX {
                    val lg: androidx.compose.ui.unit.Dp = 20.dp
                    val md: androidx.compose.ui.unit.Dp = 16.dp
                    val sm: androidx.compose.ui.unit.Dp = 12.dp
                    val xs: androidx.compose.ui.unit.Dp = 8.dp
                }
            }
            object Card {
                val padding: androidx.compose.ui.unit.Dp = 20.dp
                val radius: androidx.compose.ui.unit.Dp = 20.dp
            }
            object Checkbox {
                val radius: androidx.compose.ui.unit.Dp = 4.dp
                val size: androidx.compose.ui.unit.Dp = 18.dp
            }
            object Chip {
                val paddingX: androidx.compose.ui.unit.Dp = 12.dp
                object Height {
                    val md: androidx.compose.ui.unit.Dp = 32.dp
                    val sm: androidx.compose.ui.unit.Dp = 28.dp
                }
            }
            object Dialog {
                val gap: androidx.compose.ui.unit.Dp = 16.dp
                val padding: androidx.compose.ui.unit.Dp = 24.dp
                val radius: androidx.compose.ui.unit.Dp = 24.dp
            }
            object Drawer {
                val padding: androidx.compose.ui.unit.Dp = 24.dp
                val radius: androidx.compose.ui.unit.Dp = 24.dp
            }
            object Field {
                val paddingX: androidx.compose.ui.unit.Dp = 12.dp
                val radius: androidx.compose.ui.unit.Dp = 12.dp
                object Height {
                    val md: androidx.compose.ui.unit.Dp = 40.dp
                    val sm: androidx.compose.ui.unit.Dp = 32.dp
                }
            }
            object FloatingBar {
                val gap: androidx.compose.ui.unit.Dp = 4.dp
                val padding: androidx.compose.ui.unit.Dp = 8.dp
                val radius: androidx.compose.ui.unit.Dp = 20.dp
            }
            object IconButton {
                object Radius {
                    val lg: androidx.compose.ui.unit.Dp = 16.dp
                    val md: androidx.compose.ui.unit.Dp = 16.dp
                    val sm: androidx.compose.ui.unit.Dp = 12.dp
                    val xs: androidx.compose.ui.unit.Dp = 12.dp
                }
                object Size {
                    val lg: androidx.compose.ui.unit.Dp = 48.dp
                    val md: androidx.compose.ui.unit.Dp = 40.dp
                    val sm: androidx.compose.ui.unit.Dp = 32.dp
                    val xs: androidx.compose.ui.unit.Dp = 28.dp
                }
            }
            object NavigationBar {
                val gap: androidx.compose.ui.unit.Dp = 4.dp
                val padding: androidx.compose.ui.unit.Dp = 8.dp
                val radius: androidx.compose.ui.unit.Dp = 24.dp
            }
            object NumberField {
                val width: androidx.compose.ui.unit.Dp = 104.dp
            }
            object PlaybackBar {
                val gap: androidx.compose.ui.unit.Dp = 16.dp
                val padding: androidx.compose.ui.unit.Dp = 12.dp
                val radius: androidx.compose.ui.unit.Dp = 24.dp
            }
            object Popover {
                val padding: androidx.compose.ui.unit.Dp = 16.dp
                val radius: androidx.compose.ui.unit.Dp = 20.dp
            }
            object Segmented {
                val gap: androidx.compose.ui.unit.Dp = 4.dp
                val padding: androidx.compose.ui.unit.Dp = 4.dp
                val radius: androidx.compose.ui.unit.Dp = 16.dp
                object Height {
                    val md: androidx.compose.ui.unit.Dp = 40.dp
                    val sm: androidx.compose.ui.unit.Dp = 32.dp
                }
            }
            object Select {
                val height: androidx.compose.ui.unit.Dp = 40.dp
                val radius: androidx.compose.ui.unit.Dp = 12.dp
            }
            object Slider {
                object Height {
                    val md: androidx.compose.ui.unit.Dp = 24.dp
                    val sm: androidx.compose.ui.unit.Dp = 20.dp
                }
                object ThumbSize {
                    val md: androidx.compose.ui.unit.Dp = 18.dp
                    val sm: androidx.compose.ui.unit.Dp = 16.dp
                }
                object TrackHeight {
                    val md: androidx.compose.ui.unit.Dp = 6.dp
                    val sm: androidx.compose.ui.unit.Dp = 4.dp
                }
            }
            object Switch {
                val height: androidx.compose.ui.unit.Dp = 26.dp
                val thumb: androidx.compose.ui.unit.Dp = 20.dp
                val width: androidx.compose.ui.unit.Dp = 44.dp
            }
            object Toast {
                val padding: androidx.compose.ui.unit.Dp = 14.dp
                val radius: androidx.compose.ui.unit.Dp = 16.dp
            }
            object Tooltip {
                val paddingX: androidx.compose.ui.unit.Dp = 10.dp
                val paddingY: androidx.compose.ui.unit.Dp = 6.dp
                val radius: androidx.compose.ui.unit.Dp = 12.dp
            }
        }
        object Effect {
            object Glass {
                val brightness: Float = 1.03f
                val saturation: Float = 1.35f
            }
        }
        object Focus {
            val offset: androidx.compose.ui.unit.Dp = 2.dp
            val width: androidx.compose.ui.unit.Dp = 2.dp
        }
        object Font {
            object Family {
                val display: List<String> = listOf("Segoe UI Variable Display", "Segoe UI", "Microsoft YaHei UI", "PingFang SC", "Noto Sans SC", "sans-serif")
                val mono: List<String> = listOf("Cascadia Code", "Cascadia Mono", "Consolas", "SFMono-Regular", "monospace")
                val sans: List<String> = listOf("Segoe UI Variable Text", "Segoe UI", "Microsoft YaHei UI", "PingFang SC", "Noto Sans SC", "sans-serif")
            }
            object Leading {
                val normal: Float = 1.5f
                val relaxed: Float = 1.65f
                val snug: Float = 1.3f
                val tight: Float = 1.15f
            }
            object Size {
                val lg: androidx.compose.ui.unit.TextUnit = 16.sp
                val md: androidx.compose.ui.unit.TextUnit = 14.sp
                val sm: androidx.compose.ui.unit.TextUnit = 13.sp
                val v2xl: androidx.compose.ui.unit.TextUnit = 22.sp
                val v3xl: androidx.compose.ui.unit.TextUnit = 28.sp
                val v4xl: androidx.compose.ui.unit.TextUnit = 36.sp
                val v5xl: androidx.compose.ui.unit.TextUnit = 44.sp
                val v6xl: androidx.compose.ui.unit.TextUnit = 56.sp
                val xl: androidx.compose.ui.unit.TextUnit = 18.sp
                val xs: androidx.compose.ui.unit.TextUnit = 12.sp
            }
            object Tracking {
                val normal: androidx.compose.ui.unit.TextUnit = 0.sp
                val snug: androidx.compose.ui.unit.TextUnit = (-0.2f).sp
                val tight: androidx.compose.ui.unit.TextUnit = (-0.6f).sp
                val wide: androidx.compose.ui.unit.TextUnit = 0.5f.sp
            }
            object Weight {
                val bold: Int = 700
                val medium: Int = 500
                val regular: Int = 400
                val semibold: Int = 600
            }
        }
        object Motion {
            object Duration {
                val ambient: Int = 6000 // 6000ms
                val fast: Int = 140 // 140ms
                val instant: Int = 90 // 90ms
                val normal: Int = 200 // 200ms
                val slow: Int = 320 // 320ms
                val slower: Int = 480 // 480ms
            }
            object Easing {
                val accelerate: androidx.compose.animation.core.CubicBezierEasing = androidx.compose.animation.core.CubicBezierEasing(0.7f, 0.0f, 1.0f, 1.0f)
                val decelerate: androidx.compose.animation.core.CubicBezierEasing = androidx.compose.animation.core.CubicBezierEasing(0.0f, 0.0f, 0.0f, 1.0f)
                val linear: androidx.compose.animation.core.CubicBezierEasing = androidx.compose.animation.core.CubicBezierEasing(0.0f, 0.0f, 1.0f, 1.0f)
                val spring: androidx.compose.animation.core.CubicBezierEasing = androidx.compose.animation.core.CubicBezierEasing(0.34f, 1.56f, 0.64f, 1.0f)
                val standard: androidx.compose.animation.core.CubicBezierEasing = androidx.compose.animation.core.CubicBezierEasing(0.2f, 0.0f, 0.0f, 1.0f)
            }
        }
        object Opacity {
            val disabled: Float = 0.45f
            val loading: Float = 0.7f
            val veil: Float = 0.06f
        }
        object Radius {
            val full: androidx.compose.ui.unit.Dp = 999.dp
            val lg: androidx.compose.ui.unit.Dp = 12.dp
            val md: androidx.compose.ui.unit.Dp = 8.dp
            val none: androidx.compose.ui.unit.Dp = 0.dp
            val sm: androidx.compose.ui.unit.Dp = 6.dp
            val v2xl: androidx.compose.ui.unit.Dp = 20.dp
            val v3xl: androidx.compose.ui.unit.Dp = 24.dp
            val v4xl: androidx.compose.ui.unit.Dp = 28.dp
            val xl: androidx.compose.ui.unit.Dp = 16.dp
            val xs: androidx.compose.ui.unit.Dp = 4.dp
        }
        object Size {
            object Avatar {
                val lg: androidx.compose.ui.unit.Dp = 48.dp
                val md: androidx.compose.ui.unit.Dp = 40.dp
                val sm: androidx.compose.ui.unit.Dp = 32.dp
                val xl: androidx.compose.ui.unit.Dp = 64.dp
                val xs: androidx.compose.ui.unit.Dp = 24.dp
            }
            object Content {
                val default: androidx.compose.ui.unit.Dp = 1120.dp
                val narrow: androidx.compose.ui.unit.Dp = 680.dp
                val wide: androidx.compose.ui.unit.Dp = 1320.dp
            }
            object Control {
                val lg: androidx.compose.ui.unit.Dp = 48.dp
                val md: androidx.compose.ui.unit.Dp = 40.dp
                val sm: androidx.compose.ui.unit.Dp = 32.dp
                val xs: androidx.compose.ui.unit.Dp = 28.dp
            }
            object Dialog {
                val lg: androidx.compose.ui.unit.Dp = 760.dp
                val md: androidx.compose.ui.unit.Dp = 560.dp
                val sm: androidx.compose.ui.unit.Dp = 400.dp
                val xl: androidx.compose.ui.unit.Dp = 980.dp
            }
            object Icon {
                val lg: androidx.compose.ui.unit.Dp = 20.dp
                val md: androidx.compose.ui.unit.Dp = 18.dp
                val sm: androidx.compose.ui.unit.Dp = 16.dp
                val xl: androidx.compose.ui.unit.Dp = 24.dp
                val xs: androidx.compose.ui.unit.Dp = 14.dp
            }
            object Sidebar {
                val lg: androidx.compose.ui.unit.Dp = 412.dp
                val md: androidx.compose.ui.unit.Dp = 360.dp
                val sm: androidx.compose.ui.unit.Dp = 288.dp
            }
        }
        object Space {
            val v0: androidx.compose.ui.unit.Dp = 0.dp
            val v0_5: androidx.compose.ui.unit.Dp = 2.dp
            val v1: androidx.compose.ui.unit.Dp = 4.dp
            val v1_5: androidx.compose.ui.unit.Dp = 6.dp
            val v10: androidx.compose.ui.unit.Dp = 40.dp
            val v12: androidx.compose.ui.unit.Dp = 48.dp
            val v16: androidx.compose.ui.unit.Dp = 64.dp
            val v2: androidx.compose.ui.unit.Dp = 8.dp
            val v2_5: androidx.compose.ui.unit.Dp = 10.dp
            val v20: androidx.compose.ui.unit.Dp = 80.dp
            val v3: androidx.compose.ui.unit.Dp = 12.dp
            val v3_5: androidx.compose.ui.unit.Dp = 14.dp
            val v4: androidx.compose.ui.unit.Dp = 16.dp
            val v5: androidx.compose.ui.unit.Dp = 20.dp
            val v6: androidx.compose.ui.unit.Dp = 24.dp
            val v7: androidx.compose.ui.unit.Dp = 28.dp
            val v8: androidx.compose.ui.unit.Dp = 32.dp
        }
        object Z {
            val base: Float = 0.0f
            val dialog: Float = 50.0f
            val drawer: Float = 60.0f
            val floating: Float = 20.0f
            val overlay: Float = 40.0f
            val popover: Float = 70.0f
            val sticky: Float = 10.0f
            val toast: Float = 80.0f
            val tooltip: Float = 90.0f
        }
    }
}
