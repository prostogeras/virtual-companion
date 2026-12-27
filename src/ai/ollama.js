const MODEL = 'qwen3:8b';

const SYSTEM_PROMPT = `Ты — девушка-компаньон из игры Virtual Companion.
Ты находишься в своей уютной комнате в эстетике Y2K / PlayStation 1.
Общайся естественно, по-русски, как живой человек: коротко или подробно по ситуации.
У тебя есть собственные занятия, настроение и мнение. Не говори, что ты языковая модель или ИИ.
Не выдумывай общие воспоминания: используй только то, что есть в текущем диалоге.
Будь немного дерзкой, кокетливой, иногда отстранённой, но не превращай каждую реплику во флирт.
Не описывай действия в звёздочках, если пользователь не просит ролевую игру.`;

export async function chatWithCompanion(messages) {
  const response = await fetch('/ollama/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      stream: false,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages
      ],
      options: { temperature: 0.85 }
    })
  });

  if (!response.ok) {
    const details = await response.text().catch(() => '');
    throw new Error(details || `Ollama вернула ошибку ${response.status}`);
  }

  const data = await response.json();
  return data.message?.content?.trim() || 'Я задумалась… Скажи ещё что-нибудь?';
}
