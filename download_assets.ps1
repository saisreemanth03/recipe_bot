$brain = "C:\Users\saisr\.gemini\antigravity-ide\brain\cf1240f7-5f7a-4c99-96a5-093cd1782ad7"
$dest = "public\images\recipes"

if (-not (Test-Path $dest)) {
    New-Item -ItemType Directory -Force -Path $dest | Out-Null
}

$copyList = @{
    "hyderabadi_biryani_photo_1788073992466.jpg" = "hyderabadi-biryani.jpg"
    "andhra_fry_biryani_photo_1788074018743.jpg" = "andhra-fry-biryani.jpg"
    "veg_dum_biryani_photo_1788074046626.jpg"   = "veg-dum-biryani.jpg"
    "masala_dosa_photo_1788074075644.jpg"       = "masala-dosa.jpg"
    "butter_chicken_photo_1788074109785.jpg"    = "butter-chicken.jpg"
    "paneer_butter_masala_photo_1788074137702.jpg" = "paneer-butter-masala.jpg"
    "chicken_tikka_masala_photo_1788074168611.jpg" = "chicken-tikka-masala.jpg"
    "dal_makhani_photo_1788074206701.jpg"       = "dal-makhani.jpg"
}

foreach ($src in $copyList.Keys) {
    $srcPath = Join-Path $brain $src
    if (Test-Path $srcPath) {
        Copy-Item -Path $srcPath -Destination (Join-Path $dest $copyList[$src]) -Force
        Write-Host "Copied $src -> $($copyList[$src])"
    }
}

$downloadList = @{
    "kathi-roll.jpg"         = "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=1000&auto=format&fit=crop&q=80"
    "egg-fried-rice.jpg"     = "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1000&auto=format&fit=crop&q=80"
    "margherita-pizza.jpg"   = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000&auto=format&fit=crop&q=80"
    "tomato-pasta.jpg"       = "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=1000&auto=format&fit=crop&q=80"
    "gulab-jamun.jpg"        = "https://images.unsplash.com/photo-1593701461250-d7b22dfd3a77?w=1000&auto=format&fit=crop&q=80"
    "kesar-kheer.jpg"        = "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=1000&auto=format&fit=crop&q=80"
    "chicken-chettinad.jpg"  = "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=1000&auto=format&fit=crop&q=80"
    "pav-bhaji.jpg"          = "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=1000&auto=format&fit=crop&q=80"
    "chole-bhature.jpg"      = "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=1000&auto=format&fit=crop&q=80"
    "hakka-noodles.jpg"      = "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1000&auto=format&fit=crop&q=80"
    "burger.jpg"             = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000&auto=format&fit=crop&q=80"
    "momos.jpg"              = "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=1000&auto=format&fit=crop&q=80"
    "idli-sambar.jpg"        = "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1000&auto=format&fit=crop&q=80"
}

foreach ($item in $downloadList.Keys) {
    $targetFile = Join-Path $dest $item
    Invoke-WebRequest -Uri $downloadList[$item] -OutFile $targetFile -UserAgent "Mozilla/5.0"
    Write-Host "Downloaded $item"
}

Get-ChildItem $dest | Select-Object Name, Length
