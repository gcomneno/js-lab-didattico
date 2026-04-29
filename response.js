// createResponse costruisce un piccolo oggetto response simile a quello di Express.
function createResponse() {
  // Restituiamo un oggetto letterale, una forma molto comune in JavaScript.
  return {
    // statusCode parte da 200 come risposta di default.
    statusCode: 200,
    // body conterrà il payload finale da inviare.
    body: null,
    // sent indica se la risposta è già stata chiusa.
    sent: false,
    // send salva il payload e marca la risposta come inviata.
    send(payload) {
      // this dentro un metodo di oggetto punta all'oggetto stesso.
      if (this.sent) {
        throw new Error("Risposta già inviata");
      }

      this.body = payload;
      this.sent = true;
    }
  };
}

module.exports = createResponse;
