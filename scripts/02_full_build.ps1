# Build all the stuff
$debugOnly = $args[0] -eq '--debug-only'
if($debugOnly) {
    Write-Output 'Only Debug build (w/o cleaning)'
}

if (-not $debugOnly) {
    dotnet clean ..\datenmeister-new.slnx -c Release
    dotnet clean ..\datenmeister-new.slnx -c Debug
}

# Compile
if (-not $debugOnly) {
    dotnet build ..\datenmeister-new.slnx -c Release
}
dotnet build ..\datenmeister-new.slnx -c Debug

# Copy the Action.Executor to the example directory
Write-Output 'Copy Action.Executor to example directory'

# Create target directory in case it is not existing
New-Item -ItemType Directory -Force -Path ..\example\actions\Executable | Out-Null
$configuration = if ($debugOnly) { 'Debug' } else { 'Release' }
Copy-Item -Path "..\src\DatenMeister.Action.Executor\bin\$configuration\net10.0\*" -Destination ..\example\actions\Executable -Recurse -Force