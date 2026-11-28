# Build all the stuff
dotnet clean ..\datenmeister-new.slnx -c Release
dotnet clean ..\datenmeister-new.slnx -c Debug

# Compile
dotnet build ..\datenmeister-new.slnx -c Release
dotnet build ..\datenmeister-new.slnx -c Debug

# Copy the Action.Executor to the example directory
Write-Output 'Copy Action.Executor to example directory'

# Create target directory in case it is not existing
New-Item -ItemType Directory -Force -Path ..\example\actions\Executable | Out-Null
Copy-Item -Path ..\src\DatenMeister.Action.Executor\bin\Release\net10.0\* -Destination ..\example\actions\Executable -Recurse -Force