import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Post } from '../data/post';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private mockPosts: Post[] = [
    {
      id: 'e5f6a7b8-c9d0-1234-ef01-345678901234',
      title: 'Introduction to Spring Boot',
      content: 'Spring Boot makes it easy to create stand-alone, production-grade Spring applications that you can just run.',
      createdDate: '2024-01-15T10:30:00.000Z',
      category: { id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', name: 'Technology' }
    },
    {
      id: 'f6a7b8c9-d0e1-2345-f012-456789012345',
      title: 'Getting Started with Angular',
      content: 'Angular is a platform and framework for building single-page client applications using HTML and TypeScript.',
      createdDate: '2024-01-20T14:00:00.000Z',
      category: { id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', name: 'Technology' }
    },
    {
      id: 'a7b8c9d0-e1f2-3456-0123-567890123456',
      title: 'Exploring the French Riviera',
      content: 'The French Riviera is a beautiful destination along the Mediterranean coast of France.',
      createdDate: '2024-02-01T09:00:00.000Z',
      category: { id: 'c3d4e5f6-a7b8-9012-cdef-123456789012', name: 'Travel' }
    },
    {
      id: 'b8c9d0e1-f2a3-4567-1234-678901234567',
      title: 'The Wonders of Space',
      content: 'Space exploration has led to many incredible discoveries about our universe.',
      createdDate: '2024-02-10T11:30:00.000Z',
      category: { id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901', name: 'Science' }
    },
    {
      id: 'c9d0e1f2-a3b4-5678-2345-789012345678',
      title: 'Best Pasta Recipes',
      content: 'Italian cuisine is famous worldwide for its pasta dishes. Here are some of the best recipes to try at home.',
      createdDate: '2024-02-15T16:00:00.000Z',
      category: { id: 'd4e5f6a7-b8c9-0123-def0-234567890123', name: 'Food' }
    }
  ];

  getPosts(): Observable<Post[]> {
    return of(this.mockPosts);
  }
}
