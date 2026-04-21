module.exports = {
  development: {
    dialect: 'postgres', // Corrigido de 'dialetic' para 'dialect'
    host: "localhost",
    username: "postgres",
    password: "808801!",
    database: "aprendendo-nodejs",
    define: {
      timestamps: true, // O padrão do Sequelize é 'timestamps' no plural
      underscored: true,
      underscoredAll: true,
    }
  }
};
