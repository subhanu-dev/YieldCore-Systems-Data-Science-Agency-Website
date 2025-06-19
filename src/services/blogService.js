import { 
  collection, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc,
  query,
  orderBy,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../firebase/config";

const COLLECTION_NAME = "blogs";
const USING_FIREBASE = true; // Set to false if you want to use only localStorage

// Get all blogs
export const getAllBlogs = async () => {
  if (USING_FIREBASE) {
    try {
      const blogsQuery = query(collection(db, COLLECTION_NAME), orderBy("date", "desc"));
      const snapshot = await getDocs(blogsQuery);
      
      // Convert to array of objects
      const blogs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      // Also save to localStorage as backup
      localStorage.setItem('blogs', JSON.stringify(blogs));
      return blogs;
    } catch (error) {
      console.error("Error getting blogs from Firebase:", error);
      // Fallback to localStorage
      return getLocalBlogs();
    }
  } else {
    return getLocalBlogs();
  }
};

// Get blog by ID
export const getBlogById = async (id) => {
  if (USING_FIREBASE) {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        return getLocalBlogById(id);
      }
    } catch (error) {
      console.error("Error getting blog from Firebase:", error);
      return getLocalBlogById(id);
    }
  } else {
    return getLocalBlogById(id);
  }
};

// Create blog
export const createBlog = async (blogData) => {
  if (USING_FIREBASE) {
    try {
      // Prepare data for Firestore
      const { id, ...blogWithoutId } = blogData;
      
      // Add to Firestore
      const docRef = await addDoc(collection(db, COLLECTION_NAME), {
        ...blogWithoutId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      const savedBlog = { id: docRef.id, ...blogData };
      
      // Save to localStorage as backup
      saveLocalBlog(savedBlog);
      
      return savedBlog;
    } catch (error) {
      console.error("Error creating blog in Firebase:", error);
      // Fallback to localStorage only
      return createLocalBlog(blogData);
    }
  } else {
    return createLocalBlog(blogData);
  }
};

// Update blog
export const updateBlog = async (id, blogData) => {
  if (USING_FIREBASE) {
    try {
      // Update in Firestore
      const docRef = doc(db, COLLECTION_NAME, id);
      await updateDoc(docRef, {
        ...blogData,
        updatedAt: serverTimestamp()
      });
      
      const updatedBlog = { id, ...blogData };
      
      // Update in localStorage as backup
      updateLocalBlog(id, updatedBlog);
      
      return updatedBlog;
    } catch (error) {
      console.error("Error updating blog in Firebase:", error);
      return updateLocalBlog(id, blogData);
    }
  } else {
    return updateLocalBlog(id, blogData);
  }
};

// Delete blog
export const deleteBlog = async (id) => {
  if (USING_FIREBASE) {
    try {
      // Delete from Firestore
      const docRef = doc(db, COLLECTION_NAME, id);
      await deleteDoc(docRef);
      
      // Delete from localStorage as well
      deleteLocalBlog(id);
      
      return true;
    } catch (error) {
      console.error("Error deleting blog from Firebase:", error);
      return deleteLocalBlog(id);
    }
  } else {
    return deleteLocalBlog(id);
  }
};

// ======= LOCAL STORAGE METHODS =======

// Get all blogs from localStorage
export const getLocalBlogs = () => {
  try {
    const blogs = JSON.parse(localStorage.getItem('blogs') || '[]');
    return blogs.sort((a, b) => new Date(b.date) - new Date(a.date));
  } catch (error) {
    console.error("Error getting local blogs:", error);
    return [];
  }
};

// Get blog by ID from localStorage
export const getLocalBlogById = (id) => {
  const blogs = getLocalBlogs();
  return blogs.find(blog => blog.id === id) || null;
};

// Create blog in localStorage
export const createLocalBlog = (blogData) => {
  try {
    const blogs = getLocalBlogs();
    
    // Generate ID if not provided
    const newBlog = {
      ...blogData,
      id: blogData.id || `blog-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
    };
    
    blogs.unshift(newBlog);
    localStorage.setItem('blogs', JSON.stringify(blogs));
    
    return newBlog;
  } catch (error) {
    console.error("Error creating local blog:", error);
    throw error;
  }
};

// Update blog in localStorage
export const updateLocalBlog = (id, blogData) => {
  try {
    const blogs = getLocalBlogs();
    const updatedBlogs = blogs.map(blog => blog.id === id ? { ...blog, ...blogData, id } : blog);
    
    localStorage.setItem('blogs', JSON.stringify(updatedBlogs));
    return { id, ...blogData };
  } catch (error) {
    console.error("Error updating local blog:", error);
    throw error;
  }
};

// Delete blog from localStorage
export const deleteLocalBlog = (id) => {
  try {
    const blogs = getLocalBlogs();
    const updatedBlogs = blogs.filter(blog => blog.id !== id);
    
    localStorage.setItem('blogs', JSON.stringify(updatedBlogs));
    return true;
  } catch (error) {
    console.error("Error deleting local blog:", error);
    throw error;
  }
};

// Helper to save a blog to localStorage
export const saveLocalBlog = (blog) => {
  try {
    const blogs = getLocalBlogs();
    const existingIndex = blogs.findIndex(b => b.id === blog.id);
    
    if (existingIndex >= 0) {
      blogs[existingIndex] = blog;
    } else {
      blogs.unshift(blog);
    }
    
    localStorage.setItem('blogs', JSON.stringify(blogs));
  } catch (error) {
    console.error("Error saving blog to localStorage:", error);
  }
};
