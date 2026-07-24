export async function onRequestPost(context) {
  try {
    const { questionId, vote } = await context.request.json();
    
    // DB - это имя, которое вы привязали в Cloudflare (Binding)
    await context.env.DB.prepare(
      "INSERT INTO votes (question_id, vote) VALUES (?, ?)"
    ).bind(questionId, vote).run();

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
