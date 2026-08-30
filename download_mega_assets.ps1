$dest = "public\images\recipes"

$megaList = @{
    "poha.jpg"          = "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1000&auto=format&fit=crop&q=80"
    "samosa.jpg"        = "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1000&auto=format&fit=crop&q=80"
    "pani-puri.jpg"     = "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=1000&auto=format&fit=crop&q=80"
    "tacos.jpg"         = "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1000&auto=format&fit=crop&q=80"
    "ramen.jpg"         = "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1000&auto=format&fit=crop&q=80"
    "falafel.jpg"       = "https://images.unsplash.com/photo-1540914124281-342587941389?w=1000&auto=format&fit=crop&q=80"
    "fish-curry.jpg"    = "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=1000&auto=format&fit=crop&q=80"
    "palak-paneer.jpg"  = "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1000&auto=format&fit=crop&q=80"
    "kadai-paneer.jpg"  = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
    "rogan-josh.jpg"    = "https://images.unsplash.com/photo-1544025162-d76694265947?w=1000&auto=format&fit=crop&q=80"
    "brownie.jpg"       = "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1000&auto=format&fit=crop&q=80"
    "filter-coffee.jpg" = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1000&auto=format&fit=crop&q=80"
    "masala-chai.jpg"   = "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=1000&auto=format&fit=crop&q=80"
    "mango-lassi.jpg"   = "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=1000&auto=format&fit=crop&q=80"
    "sandwich.jpg"      = "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=1000&auto=format&fit=crop&q=80"
    "shawarma.jpg"      = "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=1000&auto=format&fit=crop&q=80"
    "vada-pav.jpg"      = "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=1000&auto=format&fit=crop&q=80"
    "medu-vada.jpg"     = "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1000&auto=format&fit=crop&q=80"
    "aloo-paratha.jpg"  = "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=1000&auto=format&fit=crop&q=80"
    "bisibelebath.jpg"  = "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1000&auto=format&fit=crop&q=80"
    "curd-rice.jpg"     = "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1000&auto=format&fit=crop&q=80"
}

foreach ($k in $megaList.Keys) {
    $target = Join-Path $dest $k
    if (-not (Test-Path $target)) {
        try {
            Invoke-WebRequest -Uri $megaList[$k] -OutFile $target -UserAgent "Mozilla/5.0"
            Write-Host "Downloaded ${k}"
        } catch {
            Write-Host "Failed ${k}"
        }
    }
}
