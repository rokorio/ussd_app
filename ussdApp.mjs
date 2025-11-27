// const defaultmenu=require("ussd-flow").DefaultMenu();
// const menu = new defaultmenu()
import { DefaultMenu } from "ussd-flow";
export  function setupUSSD (app)  {
    app.registerState({
        name:"welcome",
        async render(ctx){
            return  new DefaultMenu("welcome to nyeri muwa court , Choose :",[
                {key:"1" ,text:"check balance" ,action:"balance"},
                {key:"2" ,text: "get assistance from mercy ", action:"help"},
                {key:"3" ,text: "get assistance from nyla ", action:"nyla"},
                {key:"4" , text:"exit" ,action:"exit"},
            ]);
        }
    });
    app.registerState({
        name:"balance",
        async render(ctx){
            const balance=20031;
            return{message :` mercy balance is ${balance}`, type:"end"};
        }
    });

    app.registerState({
        name:"help",
        async render(ctx){
            return {message:`my name is mercy wanjiku I can help you`,type :"end"}
        }
    });
    app.registerState({
        name:"nyla",
        async render(ctx){
            return {message:`my name is Nyla nyambura Rukorio I can help you`,type :"end"}
        }
    });
     app.registerState({
        name:"exit",
        async render(ctx){
            return {message:`Good bye We love you`,type :"end"}
        }
    });

    return app;

}
