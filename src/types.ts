export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};


export type RootStackParamList = {
  Home: undefined; 
  Detail: { postId: number; postTitle: string; postBody: string }; 
  Location: undefined; 
};