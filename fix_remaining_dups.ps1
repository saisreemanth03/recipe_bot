$dest = "public\images\recipes"

$fixes = @{
    "medu-vada.jpg"        = "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1000&auto=format&fit=crop&q=80"
    "samosa.jpg"           = "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1000&auto=format&fit=crop&q=80"
    "vada-pav.jpg"         = "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=1000&auto=format&fit=crop&q=80"
    "beerakaya-pappu.jpg"  = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
    "chole-bhature.jpg"    = "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=1000&auto=format&fit=crop&q=80"
    "pav-bhaji.jpg"        = "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1000&auto=format&fit=crop&q=80"
    "podi-idli.jpg"        = "https://images.unsplash.com/photo-1567337710282-00832b415979?w=1000&auto=format&fit=crop&q=80"
    "vankaya-pachadi.jpg"  = "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1000&auto=format&fit=crop&q=80"
    "semiya-upma.jpg"      = "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1000&auto=format&fit=crop&q=80"
    "dosakaya-pachadi.jpg" = "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1000&auto=format&fit=crop&q=80"
    "idli-sambar.jpg"      = "https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=1000&auto=format&fit=crop&q=80"
    "poha.jpg"             = "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=1000&auto=format&fit=crop&q=80"
    "dondakaya-fry.jpg"    = "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=1000&auto=format&fit=crop&q=80"
    "dondakaya-pachadi.jpg"= "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000&auto=format&fit=crop&q=80"
    "bendakaya-pachadi.jpg"= "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000&auto=format&fit=crop&q=80"
    "gongura-pachadi.jpg"  = "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=1000&auto=format&fit=crop&q=80"
    "rasmalai.jpg"         = "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=1000&auto=format&fit=crop&q=80"
}

foreach ($k in $fixes.Keys) {
    $target = Join-Path $dest $k
    try {
        Invoke-WebRequest -Uri $fixes[$k] -OutFile $target -UserAgent "Mozilla/5.0"
        Write-Host "Updated ${k}"
    } catch {
        Write-Host "Failed ${k}"
    }
}
