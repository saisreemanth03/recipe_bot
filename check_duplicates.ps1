$files = Get-ChildItem "public\images\recipes\*.jpg"
$hashTable = @{}

foreach ($f in $files) {
    $hash = (Get-FileHash $f.FullName).Hash
    if (-not $hashTable.ContainsKey($hash)) {
        $hashTable[$hash] = @()
    }
    $hashTable[$hash] += $f.Name
}

foreach ($h in $hashTable.Keys) {
    if ($hashTable[$h].Count -gt 1) {
        Write-Host "DUPLICATE GROUP (" $hashTable[$h].Count "):"
        $hashTable[$h] | ForEach-Object { Write-Host "  - $_" }
    }
}
