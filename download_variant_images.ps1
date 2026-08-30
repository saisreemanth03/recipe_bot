$dest = "public\images\recipes"

$newImages = @{
    # Noodles
    "schezwan-chicken-noodles.jpg"  = "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1000&auto=format&fit=crop&q=80"
    "chilli-garlic-noodles.jpg"     = "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=1000&auto=format&fit=crop&q=80"
    "singapore-egg-noodles.jpg"     = "https://images.unsplash.com/photo-1552611052-33e04de081de?w=1000&auto=format&fit=crop&q=80"
    "pad-thai-noodles.jpg"          = "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=1000&auto=format&fit=crop&q=80"

    # Momos
    "chicken-momos.jpg"             = "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=1000&auto=format&fit=crop&q=80"
    "fried-kurkure-momos.jpg"       = "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=1000&auto=format&fit=crop&q=80"
    "tandoori-momos.jpg"            = "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1000&auto=format&fit=crop&q=80"

    # Pizzas
    "farmhouse-pizza.jpg"           = "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1000&auto=format&fit=crop&q=80"
    "bbq-chicken-pizza.jpg"         = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000&auto=format&fit=crop&q=80"
    "paneer-makhani-pizza.jpg"      = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000&auto=format&fit=crop&q=80"
    "pepperoni-pizza.jpg"           = "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=1000&auto=format&fit=crop&q=80"

    # Upma variants
    "semiya-upma.jpg"               = "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1000&auto=format&fit=crop&q=80"
    "oats-upma.jpg"                 = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000&auto=format&fit=crop&q=80"
    "bread-upma.jpg"                = "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=1000&auto=format&fit=crop&q=80"

    # Idli variants
    "podi-idli.jpg"                 = "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1000&auto=format&fit=crop&q=80"
    "rava-idli.jpg"                 = "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=1000&auto=format&fit=crop&q=80"
    "chilli-idli.jpg"               = "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1000&auto=format&fit=crop&q=80"

    # Dosa variants
    "mysore-masala-dosa.jpg"        = "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=1000&auto=format&fit=crop&q=80"

    # Mutton Biryani
    "mutton-biryani.jpg"            = "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1000&auto=format&fit=crop&q=80"

    # Pasta Alfredo
    "creamy-alfredo-pasta.jpg"      = "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=1000&auto=format&fit=crop&q=80"

    # Rasmalai
    "rasmalai.jpg"                  = "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=1000&auto=format&fit=crop&q=80"
}

foreach ($k in $newImages.Keys) {
    $target = Join-Path $dest $k
    if (-not (Test-Path $target)) {
        try {
            Invoke-WebRequest -Uri $newImages[$k] -OutFile $target -UserAgent "Mozilla/5.0"
            Write-Host "Downloaded $k"
        } catch {
            Write-Host "Failed ${k}"
        }
    }
}
