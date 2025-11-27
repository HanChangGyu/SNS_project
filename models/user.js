const Sequelize = require('sequelize');

class User extends Sequelize.Model {
  static initiate(sequelize) {
    return super.init({
      email: {
        type: Sequelize.STRING(40),
        allowNull: true,
        unique: true,
      },
      nick: { // 닉네임 15자
        type: Sequelize.STRING(15),
        allowNull: false,
      },
      password: { // 비밀번호 100자 (암호화)
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      provider: { // 일반 or 카카오
        type: Sequelize.STRING(10),
        allowNull: false,
        defaultValue: 'local',
      },
      snsId: {
        type: Sequelize.STRING(30),
        allowNull: true,
      },
    }, {
      sequelize,
      timestamps: true, // 유정 생성일과 유저 정보 수정일
      underscored: false, 
      modelName: 'User', // 자바스크립트에서 쓰는 이름
      tableName: 'users', // 테이블 생성시 이름
      paranoid: true, // deletedAt 유저 삭제일 (탈퇴 취소를 하게되면 복구해야하기에) soft delete
      charset: 'utf8',
      collate: 'utf8_general_ci',
    });
  }

  static associate(db) {
    db.User.hasMany(db.Post);
    db.User.belongsToMany(db.User, { // 팔로워
      foreignKey: 'followingId',
      as: 'Followers',
      through: 'Follow',
    });
    db.User.belongsToMany(db.User, { // 팔로잉
      foreignKey: 'followerId',
      as: 'Followings',
      through: 'Follow',
    });
  }
};
module.exports = User;