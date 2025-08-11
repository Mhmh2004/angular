import { Component, OnInit } from '@angular/core';
import { IPost } from '../models/post.model';

@Component({
  selector: 'app-posts',
    standalone: false,
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts implements OnInit {

  posts: IPost[] = [
    {
      title: "Angular Basics",
      body: "Learning components, bindings, and directives.",
      id: 1,
      userid: 1,
      imgurl: "https://www.okaz.com.sa/uploads/images/2023/07/03/2129963.jpg"
    },
    {
      title: "Angular Basics",
      body: "Learning components, bindings, and directives.",
      id: 2,
      userid: 1,
      imgurl: "https://www.okaz.com.sa/uploads/images/2023/07/03/2129963.jpg"
    },
    {
      title: "Angular Basics",
      body: "Learning components, bindings, and directives.",
      id: 3,
      userid: 1,
      imgurl: "https://www.okaz.com.sa/uploads/images/2023/07/03/2129963.jpg"
    }
  ];

  displayPosts: IPost[] = [];

  ngOnInit() {
    this.showPosts();
  }

  showPosts() {
    this.displayPosts = [...this.posts];
  }

  deletePost(id: number) {
    this.posts = this.posts.filter(post => post.id !== id);
    this.showPosts();
  }
}
