import { AbilityBuilder, createMongoAbility } from "@casl/ability";
const defineAbility = (user) => {
  const { can, build } = new AbilityBuilder(createMongoAbility);
  if (user.role === "admin") {
    can("manage", "all");
  }
  can("write", Post, { authorId: user.id });
  can("read", Article, { published: true });
  return build();
};
class Post {
  constructor(authorId, published, title) {
    this.published = published;
    this.title = title;
    this.authorId = authorId;
  }
}
class Article {
  constructor(published) {
    this.published = published;
  }
}
class User {
  id;
  role;
  constructor(id, role = "user") {
    this.id = id;
    this.role = role;
  }
}
const user = new User(1, "user");

const ability = defineAbility(user);
const post = new Post(1, true, "Hello world");
const isAllowed = ability.can("read", post);
isAllowed;
