export default function ContactPage() {
  return (
    <section className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-4">Contato</h1>
      <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
        Quer entrar em contato? Preencha o formulário abaixo ou envie um e-mail.
      </p>

      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Seu nome"
          className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-bgLight dark:bg-bgDark"
        />
        <input
          type="email"
          placeholder="Seu e-mail"
          className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-bgLight dark:bg-bgDark"
        />
        <textarea
          placeholder="Sua mensagem"
          rows={5}
          className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-bgLight dark:bg-bgDark"
        />
        <button
          type="submit"
          className="bg-primary text-white py-3 rounded-lg hover:opacity-90 transition"
        >
          Enviar Mensagem
        </button>
      </form>
    </section>
  )
}
