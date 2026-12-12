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

# Compile and publish all the self-contained stuff
cd ..

dotnet publish src/Web/DatenMeister.WebServer/DatenMeister.WebServer.csproj -c Release --no-self-contained -o publish/dotnet/WebServer
dotnet publish src/Web/DatenMeister.WebServer/DatenMeister.WebServer.csproj -c Release -r win-x64 --self-contained true -o publish/win-x64/WebServer
dotnet publish src/Web/DatenMeister.WebServer/DatenMeister.WebServer.csproj -c Release -r linux-x64 --self-contained true -o publish/linux-x64/WebServer

dotnet publish src/DatenMeister.Action.Executor/DatenMeister.Action.Executor.csproj -c Release --no-self-contained true -o publish/dotnet/Action.Executor
dotnet publish src/DatenMeister.Action.Executor/DatenMeister.Action.Executor.csproj -c Release -r win-x64 --self-contained true -o publish/win-x64/Action.Executor
dotnet publish src/DatenMeister.Action.Executor/DatenMeister.Action.Executor.csproj -c Release -r linux-x64 --self-contained true -o publish/linux-x64/Action.Executor

cd scripts

# Copy the Action.Executor to the example directory
Write-Output 'Copy Action.Executor to example directory'

# Create target directory in case it is not existing
New-Item -ItemType Directory -Force -Path ..\example\actions\Executable | Out-Null
$configuration = if ($debugOnly) { 'Debug' } else { 'Release' }
Copy-Item -Path "..\src\DatenMeister.Action.Executor\bin\$configuration\net10.0\*" -Destination ..\example\actions\Executable -Recurse -Force