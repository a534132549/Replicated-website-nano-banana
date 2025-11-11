export default function AuthCodeError() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-md w-full bg-card border border-border rounded-lg p-8 text-center">
        <div className="text-destructive text-5xl mb-4">⚠️</div>
        <h1 className="text-2xl font-bold text-foreground mb-4">
          Authentication Error
        </h1>
        <p className="text-muted-foreground mb-6">
          Sorry, we couldn't complete the authentication process. This could be due to:
        </p>
        <ul className="text-left text-muted-foreground mb-6 space-y-2">
          <li>• An invalid or expired authentication code</li>
          <li>• The authentication was cancelled</li>
          <li>• A configuration issue with the OAuth provider</li>
        </ul>
        <a
          href="/"
          className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-accent transition-colors"
        >
          Return to Home
        </a>
      </div>
    </div>
  )
}
