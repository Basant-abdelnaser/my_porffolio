import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AboutService } from '../../about-service';
interface Post {
  _id: string;
  date: string;
  title: string;
  description: string;
}
@Component({
  selector: 'app-about-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './about-dashboard.html',
  styleUrl: './about-dashboard.css',
})
export class AboutDashboard {
  posts: Post[] = [];
  isEditing: boolean = false;
  editingPostId: string | null = null;
  editForm = {
    date: '',
    title: '',
    description: '',
  };
  constructor(private aboutService: AboutService, private cdr: ChangeDetectorRef) {}
  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.aboutService.getAboutData().subscribe((data) => {
      this.posts = data;
      console.log('about data loaded:', this.posts);
      this.cdr.detectChanges();
    });
  }

  onSubmit(
    dateInput: HTMLInputElement,
    titleInput: HTMLInputElement,
    descInput: HTMLTextAreaElement
  ): void {
    const newPost: any = {
      date: dateInput.value,
      title: titleInput.value,
      description: descInput.value,
    };

    if (dateInput.value && titleInput.value && descInput.value) {
      // Clear form
      dateInput.value = '';
      titleInput.value = '';
      descInput.value = '';

      // Here you would call your service to save to backend
      // this.postService.create(newPost).subscribe();
      this.aboutService.addAboutData(newPost).subscribe((data) => {
        this.loadData();
        alert('Post added successfully!');
      });
    } else {
      alert('Please fill in all fields');
    }
  }

  editPost(post: Post): void {
    this.isEditing = true;
    this.editingPostId = post._id;
    this.editForm = {
      date: post.date,
      title: post.title,
      description: post.description,
    };
  }

  updatePost(): void {
    if (this.editingPostId) {
      console.log('editingPostId', this.editingPostId);
      const index = this.posts.findIndex((p) => p._id === this.editingPostId);
      console.log('index', index);
      if (index) {
        this.aboutService.updateAboutData(this.editingPostId, this.editForm).subscribe((data) => {
          this.loadData();
          alert('Post updated successfully!');
        });
      }

      // Here you would call your service to update backend
      // this.postService.update(this.editingPostId, this.editForm).subscribe();

      this.cancelEdit();
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.editingPostId = null;
    this.editForm = {
      date: '',
      title: '',
      description: '',
    };
  }

  deletePost(id: string): void {
    if (confirm('Are you sure you want to delete this post?')) {
      this.posts = this.posts.filter((post) => post._id !== id);

      // Here you would call your service to delete from backend
      // this.postService.delete(id).subscribe();
      this.aboutService.deleteAboutData(id).subscribe((data) => {
        this.loadData();
        alert('Post deleted successfully!');
      });
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
