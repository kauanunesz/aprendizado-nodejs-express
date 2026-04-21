import { Sequelize, Model } from "sequelize";

class Professor extends Model {
    static init(sequelize)
    {
        super.init({
            name: Sequelize.STRING,
            email: Sequelize.STRING,
            status: Sequelize.ENUM("ATIVO", "ARQUIVADO"),
        },
    {
        sequelize,
    }
    )
    }
}

export default Professor;