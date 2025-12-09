"use client"; // required if using client-side features like Redux Provider

import { Toaster } from "react-hot-toast";
import { persistor, store } from "../store/store";
import "./globals.css";
import { Provider } from "react-redux";
import ErrorBoundary from "./ErrorBoundary";
import { PersistGate } from "redux-persist/integration/react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ErrorBoundary>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
          {children}

            <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: { background: '#333', color: '#fff' },
          }}
        />
        </PersistGate>
        </Provider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
