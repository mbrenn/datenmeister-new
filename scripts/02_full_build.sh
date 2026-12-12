# Build all the stuff
dotnet clean ../datenmeister-new.slnx -c Release
dotnet clean ../datenmeister-new.slnx -c Debug

# Compile 
dotnet build ../datenmeister-new.slnx -c Release
dotnet build ../datenmeister-new.slnx -c Debug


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
echo Copy Action.Executor to example directory

# Create target directory in case it is not existing
mkdir -p ../example/actions/Executable
cp -r ../src/DatenMeister.Action.Executor/bin/Release/net10.0/* ../example/actions/Executable


