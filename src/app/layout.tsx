import "./global.css";

export const metadata = {
  charset: "UTF-8",
  name: "viewport",
  content: "width=device-width, initial-scale=1.0"
};

export default function AppLayout({
    children
}: {
        children: React.ReactNode
}) {
    return (
        <html lang="en">
        <head>
            <title>UChat</title>
        </head>
        <body>
            <main>{children}</main>
        </body>
        </html>    
    )
};