//Module.exports exporta objetos para que se puedan utilizar en otras clases
module.exports = (sequelize, Sequelize) => {
    //Definimos "cliente" con type sequelize para que coincida con el de la BD 
    //En nuestro código, es Cliente y en la BD es cliente
    const Cliente = sequelize.define("cliente", {
        nombre:{
            type: Sequelize.STRING
        },
        apellido:{
            type: Sequelize.STRING
        },
        direccion:{
            type: Sequelize.STRING
        },
        correo:{
            type: Sequelize.STRING
        },
        telefono:{
            type: Sequelize.STRING
        },
        ingreso:{
            type: Sequelize.DATE
        },
        status: {
            type: Sequelize.BOOLEAN
        }
        
    });
    return Cliente;
};
