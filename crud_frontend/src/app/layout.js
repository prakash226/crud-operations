import "bootstrap/dist/css/bootstrap.min.css";

import RelayProvider from "./RelayProvider";

export const metadata = {
  title: "User CRUD",
};

export default function RotLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <RelayProvider>{children}</RelayProvider>
      </body>
    </html>
  );
}
