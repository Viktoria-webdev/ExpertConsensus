The application consists of a client-side and a server-side component. A server must be running for the application to work.

**a.** Node.js and npm must be installed on your computer.

If Node.js is not installed, download it from the official [Node.js website](https://nodejs.org/) and install it. npm will be installed automatically together with Node.js.

**b.** Open the command prompt and navigate to the project folder using the following command:

```bash
cd project_folder
```

**c.** Run the following commands to initialize the project and install the required dependencies:

```bash
npm init -y
npm install express fs cors ejs
```

**d.** To start the server, enter the following command:

```bash
node server.js
```

**e.** If everything is set up correctly, the command prompt will display the following message:

```text
Server is running at http://localhost:3000
```

Open this URL in your web browser to access the application.