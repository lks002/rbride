 const botao = document.getElementById("btn");
            const msg = document.getElementById("msg");
            botao.addEventListener("click", () => {
                msg.textContent = "funcionou!";
            });