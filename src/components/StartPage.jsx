export default function StartPage() {
  return (
    <main className="de-start">
      <h1>Your app goes here</h1>
      <p>Pass it as children to preview it. Until then, try the keyboard on these fields.</p>
      <form>
        <label>
          Name
          <input type="text" autoComplete="off" />
        </label>
        <label>
          Email
          <input type="email" autoComplete="off" />
        </label>
        <label>
          Phone
          <input type="tel" autoComplete="off" />
        </label>
        <label>
          Message
          <textarea rows={4} />
        </label>
      </form>
    </main>
  );
}
