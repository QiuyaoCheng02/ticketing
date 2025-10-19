import mongoose from "mongoose";
// An interface that describes the properties that
//are required to create a new User
interface UserAtters {
  //attributes required
  email: string;
  password: string;
}
//Interface describes properties that
//user model has
interface UserModel extends mongoose.Model<UserDoc> {
  //build input attrs returns and return UserDoc
  build(attrs: UserAtters): UserDoc;
}
// Interface describes properties
//that User Document(a single user) has
interface UserDoc extends mongoose.Document {
  email: string;
  password: string;
}
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
});
userSchema.statics.build = (atters: UserAtters) => {
  return new User(atters);
};
//mongoose.model<TDocument, TModel>
//<mongo 文档类型, return 的 model 类型>
const User = mongoose.model<any, UserModel>("User", userSchema);

const user = User.build({
  email: "tst@test.com",
  password: "sdfasdfe",
});

//buildUser has to follow the UserAtters
/** 
buildUser({
    email:"tst@test.com",
    password:'sdfasdfe'
})
 */

export { User };
