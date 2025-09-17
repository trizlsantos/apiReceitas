import receitasModel from "./receitasModel.js";
import chefModel from "./chefModel.js";

receitasModel.belongsToMany(chefModel, {
  through: 'chef_receitas', // nome da tabela intermediária gerada automaticamente
  foreignKey: 'receita_id',
  otherKey: 'chef_id'
});
chefModel.belongsToMany(receitasModel, {
  through: 'chef_receitas',
  foreignKey: 'chef_id',
  otherKey: 'receita_id'
});

export { chefModel, receitasModel };