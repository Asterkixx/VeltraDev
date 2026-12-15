# Genera los assets del sitio a partir del logo original.
# Uso:  powershell -ExecutionPolicy Bypass -File scripts/generate-assets.ps1
#
# Produce:
#   src/assets/logo.png        768x768  (hero + navbar)
#   public/logo-512.png        512x512  (JSON-LD, logo cuadrado)
#   public/favicon-32.png       32x32
#   public/apple-touch-icon.png 180x180
#   public/og-image.png        1200x630 (Open Graph / Twitter)
#
# El dominio de la imagen Open Graph sale de -SiteUrl o de VITE_SITE_URL.

param(
  [string]$SiteUrl = ''
)

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$sourcePath = Join-Path $root 'src\assets\logo.png'
$publicPath = Join-Path $root 'public'

if (-not $SiteUrl) { $SiteUrl = $env:VITE_SITE_URL }
if (-not $SiteUrl) { $SiteUrl = 'https://veltradev.com' }
$SiteUrl = $SiteUrl.TrimEnd('/')
$domain = $SiteUrl -replace '^https?://', ''

$bgDark   = [System.Drawing.ColorTranslator]::FromHtml('#070D12')
$textMain = [System.Drawing.ColorTranslator]::FromHtml('#E8F0F5')
$textSoft = [System.Drawing.ColorTranslator]::FromHtml('#8FA9B8')
$accent   = [System.Drawing.ColorTranslator]::FromHtml('#00D4C8')

function New-HighQualityGraphics([System.Drawing.Bitmap]$bitmap) {
  $g = [System.Drawing.Graphics]::FromImage($bitmap)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode     = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.PixelOffsetMode   = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  return $g
}

function Resize-Png([System.Drawing.Image]$image, [int]$width, [int]$height, [string]$outPath) {
  $bmp = New-Object System.Drawing.Bitmap $width, $height
  $g = New-HighQualityGraphics $bmp
  $g.Clear([System.Drawing.Color]::Transparent)
  $g.DrawImage($image, 0, 0, $width, $height)
  $g.Dispose()
  $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

# Cargar una copia para no bloquear el archivo original
$source = [System.Drawing.Image]::FromFile($sourcePath)
$logo = New-Object System.Drawing.Bitmap $source
$source.Dispose()

# ── 1. Logo del sitio ────────────────────────────────────────────────────────
Resize-Png $logo 768 768 $sourcePath
Write-Host "logo.png              -> 768x768"

# ── 2. Assets cuadrados ─────────────────────────────────────────────────────
Resize-Png $logo 512 512 (Join-Path $publicPath 'logo-512.png')
Write-Host "logo-512.png          -> 512x512"

Resize-Png $logo 32 32 (Join-Path $publicPath 'favicon-32.png')
Write-Host "favicon-32.png        -> 32x32"

Resize-Png $logo 180 180 (Join-Path $publicPath 'apple-touch-icon.png')
Write-Host "apple-touch-icon.png  -> 180x180"

# ── 3. Imagen Open Graph 1200x630 ────────────────────────────────────────────
$W = 1200
$H = 630
$og = New-Object System.Drawing.Bitmap $W, $H
$g = New-HighQualityGraphics $og

# Fondo con degradado diagonal
$bgRect = New-Object System.Drawing.Rectangle 0, 0, $W, $H
$bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  $bgRect,
  [System.Drawing.ColorTranslator]::FromHtml('#0B1D24'),
  $bgDark,
  [System.Drawing.Drawing2D.LinearGradientMode]::ForwardDiagonal
)
$g.FillRectangle($bgBrush, $bgRect)

# Logo a la izquierda
$logoSize = 350
$g.DrawImage($logo, 110, 140, $logoSize, $logoSize)

# Texto a la derecha
$x = 530

$fontTitle = New-Object System.Drawing.Font('Segoe UI Semibold', 62, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$brushTitle = New-Object System.Drawing.SolidBrush $textMain
$g.DrawString('Veltra Dev', $fontTitle, $brushTitle, $x, 205)

# Barra de acento
$accentBrush = New-Object System.Drawing.SolidBrush $accent
$g.FillRectangle($accentBrush, $x, 292, 56, 4)

$fontBody = New-Object System.Drawing.Font('Segoe UI', 30, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$brushBody = New-Object System.Drawing.SolidBrush $textSoft
$g.DrawString('Diagnóstico de procesos,', $fontBody, $brushBody, $x, 326)
$g.DrawString('digitalización y software a medida', $fontBody, $brushBody, $x, 368)

$fontSmall = New-Object System.Drawing.Font('Segoe UI', 20, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$brushSmall = New-Object System.Drawing.SolidBrush $accent
$g.DrawString($domain, $fontSmall, $brushSmall, $x, 452)

# Borde sutil
$borderPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(60, 24, 36, 48), 2)
$g.DrawRectangle($borderPen, 1, 1, $W - 3, $H - 3)

$g.Dispose()
$og.Save((Join-Path $publicPath 'og-image.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$og.Dispose()

$fontTitle.Dispose(); $brushTitle.Dispose()
$accentBrush.Dispose(); $fontBody.Dispose(); $brushBody.Dispose()
$fontSmall.Dispose(); $brushSmall.Dispose()
$borderPen.Dispose(); $bgBrush.Dispose()
$logo.Dispose()

Write-Host "og-image.png          -> 1200x630"
Write-Host "Listo."
