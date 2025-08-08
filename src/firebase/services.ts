import { collection, addDoc, getDocs, query, where, orderBy, limit } from 'firebase/firestore';
import { db } from './config';

// Interface for registration data
export interface RegistrationData {
  name: string;
  email: string;
  phone?: string;
  profession?: string;
  company?: string;
  experience?: string;
  interests?: string[];
  hearAbout?: string;
  newsletter: boolean;
  registrationDate: Date;
}

// Interface for event data
export interface EventData {
  id?: string;
  title: string;
  date: Date | string;
  location: string;
  description: string;
  imageUrl: string;
  category: string;
  isUpcoming: boolean;
  registrationUrl?: string;
}

// Interface for contact form data
export interface ContactFormData {
  name: string;
  email: string;
  subject?: string;
  message: string;
  submissionDate: Date;
}

/**
 * Add a new registration to Firestore
 */
export const addRegistration = async (data: Omit<RegistrationData, 'registrationDate'>) => {
  try {
    const registrationData: RegistrationData = {
      ...data,
      registrationDate: new Date()
    };
    
    const docRef = await addDoc(collection(db, 'registrations'), registrationData);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding registration: ', error);
    return { success: false, error };
  }
};

/**
 * Add a contact form submission to Firestore
 */
export const submitContactForm = async (data: Omit<ContactFormData, 'submissionDate'>) => {
  try {
    const contactData: ContactFormData = {
      ...data,
      submissionDate: new Date()
    };
    
    const docRef = await addDoc(collection(db, 'contactSubmissions'), contactData);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error submitting contact form: ', error);
    return { success: false, error };
  }
};

/**
 * Get upcoming events from Firestore
 */
export const getUpcomingEvents = async (limitCount = 3) => {
  try {
    const eventsQuery = query(
      collection(db, 'events'),
      where('isUpcoming', '==', true),
      orderBy('date', 'asc'),
      limit(limitCount)
    );
    
    const querySnapshot = await getDocs(eventsQuery);
    const events: EventData[] = [];
    
    querySnapshot.forEach((doc) => {
      events.push({ id: doc.id, ...doc.data() } as EventData);
    });
    
    return events;
  } catch (error) {
    console.error('Error getting upcoming events: ', error);
    return [];
  }
};

/**
 * Get past events from Firestore
 */
export const getPastEvents = async (limitCount = 6) => {
  try {
    const eventsQuery = query(
      collection(db, 'events'),
      where('isUpcoming', '==', false),
      orderBy('date', 'desc'),
      limit(limitCount)
    );
    
    const querySnapshot = await getDocs(eventsQuery);
    const events: EventData[] = [];
    
    querySnapshot.forEach((doc) => {
      events.push({ id: doc.id, ...doc.data() } as EventData);
    });
    
    return events;
  } catch (error) {
    console.error('Error getting past events: ', error);
    return [];
  }
};

/**
 * Get all events from Firestore
 */
export const getAllEvents = async () => {
  try {
    const eventsQuery = query(
      collection(db, 'events'),
      orderBy('date', 'desc')
    );
    
    const querySnapshot = await getDocs(eventsQuery);
    const events: EventData[] = [];
    
    querySnapshot.forEach((doc) => {
      events.push({ id: doc.id, ...doc.data() } as EventData);
    });
    
    return events;
  } catch (error) {
    console.error('Error getting all events: ', error);
    return [];
  }
};

/**
 * Get events by category from Firestore
 */
export const getEventsByCategory = async (category: string) => {
  try {
    const eventsQuery = query(
      collection(db, 'events'),
      where('category', '==', category),
      orderBy('date', 'desc')
    );
    
    const querySnapshot = await getDocs(eventsQuery);
    const events: EventData[] = [];
    
    querySnapshot.forEach((doc) => {
      events.push({ id: doc.id, ...doc.data() } as EventData);
    });
    
    return events;
  } catch (error) {
    console.error(`Error getting events by category ${category}: `, error);
    return [];
  }
};