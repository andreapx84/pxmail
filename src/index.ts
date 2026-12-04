export default {
  async email(message: Message, env: Env, ctx: ExecutionContext) {
    const recipient = message.to.toLowerCase();
    const sender = message.from;

    const baseDestinations: string[] = [
      "lusibenav7938@yahoo.com",
      "sandragonza80@yahoo.com"
    ];

    let extraDestinations: string[] = [];
    try {
      const kvValue = await env.EMAIL_ROUTES.get(recipient);
      if (kvValue) {
        extraDestinations = JSON.parse(kvValue);
        console.log(`Alias: ${recipient} -> ${extraDestinations.length} extra`);
      }
    } catch (error) {
      console.error(`Error KV ${recipient}:`, (error as Error).message);
    }

    const allDestinations = [...new Set([...baseDestinations, ...extraDestinations])];
    console.log(`Email ${sender} -> ${recipient}. Total: ${allDestinations.length}`);

    const results = await Promise.allSettled(
      allDestinations.map((dest) => message.forward(dest))
    );

    results.forEach((res, i) => {
      if (res.status === "fulfilled") {
        console.log(`OK  ${recipient} -> ${allDestinations[i]}`);
      } else {
        console.error(`ERR ${recipient} -> ${allDestinations[i]}: ${res.reason}`);
      }
    });
  }
};
