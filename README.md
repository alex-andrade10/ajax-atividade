
---

## 🔬 Comparação dos Métodos

### 1️⃣ XMLHttpRequest
- É o método mais antigo de realizar requisições AJAX.
- Sintaxe verbosa e difícil de manter.
- Requer callbacks e tratamento manual de erros.
- Pouco usado atualmente.

### 2️⃣ Fetch
- Introduzido no ES6.
- Sintaxe mais simples e moderna.
- Retorna uma `Promise`.
- Melhor legibilidade que `XMLHttpRequest`.

### 3️⃣ Promises
- Forma de controlar código assíncrono sem "callback hell".
- Facilita o encadeamento (`then` / `catch`).
- Pode deixar o código mais limpo, mas ainda verboso em sequências longas.

### 4️⃣ Async/Await
- Introduzido no ES8 (ES2017).
- Permite escrever código assíncrono com aparência de código síncrono.
- Muito mais legível e fácil de depurar.
- É a abordagem mais usada atualmente.

---

## ⚡ Comparação de Desempenho

| Método             | Facilidade de Uso | Performance | Indicado para |
|--------------------|------------------|--------------|----------------|
| XMLHttpRequest     | ❌ Difícil        | Boa          | Sistemas legados |
| Fetch              | ✅ Simples        | Excelente    | Aplicações modernas |
| Promises           | ✅ Simples        | Excelente    | Qualquer cenário assíncrono |
| Async/Await        | ✅✅ Muito fácil  | Excelente    | Código limpo e moderno |

Os testes de desempenho com o arquivo `perf/perf-runner.js` mostraram resultados muito próximos entre os métodos — a principal diferença está na **facilidade de leitura e manutenção do código**, não na velocidade.

---

## 🧠 Conclusão
A abordagem com **`async/await`** é atualmente a mais recomendada por ser moderna, limpa e intuitiva.  
`fetch` é a base de todas as outras e oferece uma API padrão.  
`XMLHttpRequest` deve ser evitado em novos projetos.

---

### 👨‍💻 Autor
Alex Andrade Gabriel e Gustavo dos Santos Oliveira — Data: Novembro de 2025
