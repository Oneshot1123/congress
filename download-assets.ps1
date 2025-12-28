# Download key assets from the live site into ./assets
# Usage (PowerShell):
#   cd c:\Users\ADMIN\Desktop\congress\zohran-clone
#   .\download-assets.ps1

$assets = @(
    @{ url = 'https://www.transition2025.com/images/mark-light.svg'; out = 'assets/mark-light.svg' },
    @{ url = 'https://cdn.sanity.io/images/dhomjtxe/production/39ead2ec33d94226fc952886e5b93998af3f60a0-1920x499.png?auto=format&h=215&w=828&fit=min'; out = 'assets/hero-banner.png' },
    @{ url = 'https://cdn.sanity.io/images/dhomjtxe/production/6557170e04589386ae0b0e791e7ad713433243c6-2048x2053.png?auto=format&h=642&w=640&fit=min'; out = 'assets/profile.png' }
)

If (-Not (Test-Path -Path "assets")) {
    New-Item -ItemType Directory -Path "assets" | Out-Null
}

foreach ($a in $assets) {
    $url = $a.url
    $out = $a.out
    Write-Host "Downloading $url -> $out"
    try {
        Invoke-WebRequest -Uri $url -OutFile $out -UseBasicParsing -ErrorAction Stop
    } catch {
        Write-Warning "Failed to download $url : $_"
    }
}

Write-Host "Done. Review files in ./assets and open index.html to preview."
