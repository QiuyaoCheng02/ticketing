import mongoose from "mongoose";
import { Password } from "../services/password";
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
const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  //formatting JSON in Properties in Mongodb
  {
    toJSON: {
      transform(doc: any, ret: any) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.password;
        delete ret.__v;
      },
    },
  }
);
userSchema.pre("save", async function (done) {
  //only hash the password if it is modified
  if (this.isModified("password")) {
    const hashed = await Password.toHash(this.get("password"));
    this.set("password", hashed);
  }
  done();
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
