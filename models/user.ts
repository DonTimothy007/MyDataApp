export interface PersonalDetails {
  /** Full name (first + last or display name) */
  name: string;
  /** Age in years */
  age?: number;
  /** Sex / gender */
  sex?: string;
  /** Optional date of birth (ISO string) */
  dob?: string;
}

export interface Address {
  houseNumber?: string;
  street?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
}

export interface ContactInfo {
  email?: string;
  phone?: string;
  address?: Address;
}

export interface Education {
  primarySchool?: string;
  secondarySchool?: string;
  tertiaryInstitution?: string;
  highestDegree?: string;
  fieldOfStudy?: string;
  graduationYear?: number;
}

// Example combined shape used by the app
export interface FullProfile {
  personal: PersonalDetails;
  contact: ContactInfo;
  education: Education;
}

// Example usage:
// const example: FullProfile = {
//   personal: { name: 'Timothy Udeh', age: 25, sex: 'Male' },
//   contact: { email: 'tim@example.com', phone: '080...', address: { houseNumber: '10', state: 'Lagos' } },
//   education: { primarySchool: 'Grace Primary', secondarySchool: 'Federal College', tertiaryInstitution: 'University Name' }
// }
