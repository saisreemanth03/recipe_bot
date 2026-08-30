$dest = "public\images\recipes"

$andhraList = @{
    "gongura-mutton.jpg"     = "https://images.unsplash.com/photo-1544025162-d76694265947?w=1000&auto=format&fit=crop&q=80"
    "natu-kodi-pulusu.jpg"   = "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1000&auto=format&fit=crop&q=80"
    "telangana-mutton.jpg"   = "https://images.unsplash.com/photo-1544025162-d76694265947?w=1000&auto=format&fit=crop&q=80"
    "nellore-fish-curry.jpg" = "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=1000&auto=format&fit=crop&q=80"
    "royyala-iguru.jpg"      = "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1000&auto=format&fit=crop&q=80"
    "gutti-vankaya.jpg"      = "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1000&auto=format&fit=crop&q=80"
    "andhra-tomato-pappu.jpg"= "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
    "gongura-pappu.jpg"      = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
    "bendakaya-pulusu.jpg"   = "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1000&auto=format&fit=crop&q=80"
    "kakarakaya-fry.jpg"     = "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=1000&auto=format&fit=crop&q=80"
    "andhra-potato-kurma.jpg"= "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1000&auto=format&fit=crop&q=80"
    "mamidikaya-pappu.jpg"   = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
}

foreach ($k in $andhraList.Keys) {
    $target = Join-Path $dest $k
    if (-not (Test-Path $target)) {
        try {
            Invoke-WebRequest -Uri $andhraList[$k] -OutFile $target -UserAgent "Mozilla/5.0"
            Write-Host "Downloaded ${k}"
        } catch {
            Write-Host "Failed ${k}"
        }
    }
}
