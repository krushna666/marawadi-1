// This platform is exclusively for the Marwadi Samaj — religions and castes
// below are limited to communities recognized within the Marwadi Samaj.
export const RELIGIONS = ['Hindu', 'Jain'];

export const CASTES_BY_RELIGION: Record<string, string[]> = {
  Hindu: [
    'Maheshwari', 'Agarwal', 'Khandelwal', 'Brahmin (Marwadi)', 'Rajput', 'Jat', 'Kayastha',
    'Suthar', 'Sonar/Soni', 'Nai', 'Mali', 'Kumhar', 'Charan', 'Bishnoi', 'Vaishnav', 'Rajpurohit', 'Darji',
  ],
  Jain: ['Oswal', 'Porwal', 'Khandelwal Jain', 'Agarwal Jain', 'Parwar', 'Golecha'],
};

// Traditional gotras by caste/community. Not exhaustive — "Other" lets a
// member enter theirs if it's missing.
export const GOTRAS_BY_CASTE: Record<string, string[]> = {
  Maheshwari: [
    'Bagrecha', 'Baheti', 'Bajaj', 'Bhandari', 'Bhatter', 'Bhutra', 'Biyani', 'Chandak', 'Dad', 'Gadiya',
    'Heda', 'Jajoo', 'Kabra', 'Kachara', 'Kalani', 'Kalantri', 'Kasat', 'Kothari', 'Ladha', 'Lohia',
    'Malpani', 'Mantri', 'Mundra', 'Newar', 'Nyati', 'Rathi', 'Rungta', 'Sarda', 'Saraf', 'Soni', 'Tapadia', 'Toshniwal',
  ],
  Agarwal: [
    'Garg', 'Goyal', 'Bansal', 'Mangal', 'Airan', 'Singhal', 'Kansal', 'Goyanka', 'Bhandal', 'Nagar',
    'Kuchhal', 'Madhukul', 'Mittal', 'Tingal', 'Jindal', 'Dharan', 'Taral', 'Goel',
  ],
  Khandelwal: [
    'Kabra', 'Baid', 'Bang', 'Dhanuka', 'Jhunjhunwala', 'Kedia', 'Khemka', 'Lohia', 'Mundhra', 'Piparia',
    'Rathi', 'Saboo', 'Saraf', 'Sikchi', 'Todi',
  ],
  'Brahmin (Marwadi)': ['Bharadwaj', 'Vashistha', 'Kashyap', 'Gautam', 'Parashar', 'Shandilya', 'Vatsa', 'Kaushik', 'Garg', 'Angiras', 'Atri'],
  Rajput: ['Rathore', 'Chauhan', 'Sisodia', 'Bhati', 'Shekhawat', 'Panwar', 'Solanki', 'Chundawat', 'Jhala', 'Deora', 'Songara'],
  Jat: ['Godara', 'Beniwal', 'Poonia', 'Saran', 'Siyag', 'Bhukar', 'Dhaka', 'Kaswan', 'Chahar', 'Malik'],
  Kayastha: ['Bhatnagar', 'Saxena', 'Srivastava', 'Mathur', 'Nigam', 'Ambastha', 'Karan', 'Asthana'],
  Oswal: ['Bafna', 'Bhandari', 'Bohra', 'Chopra', 'Dugar', 'Golcha', 'Kothari', 'Lodha', 'Nahar', 'Parakh', 'Ranka', 'Sancheti', 'Surana', 'Chordia', 'Bhansali'],
  Porwal: ['Barmecha', 'Chhajed', 'Dosi', 'Kataria', 'Lunkad', 'Pahadia', 'Pitliya', 'Ostwal'],
};

export const DEFAULT_GOTRAS = ['Kashyap', 'Bharadwaj', 'Vashistha', 'Gautam', 'Parashar', 'Garg', 'Sandilya'];

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const MOTHER_TONGUES = [
  'Marwari', 'Hindi', 'Rajasthani', 'Gujarati', 'Punjabi', 'English',
];

export const COUNTRIES = ['India', 'USA', 'UK', 'Canada', 'Australia', 'UAE', 'Singapore'];

export const STATES_INDIA = ['Rajasthan', 'Maharashtra', 'Gujarat', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Uttar Pradesh', 'West Bengal', 'Punjab', 'Telangana'];

export const CITIES_BY_STATE: Record<string, string[]> = {
  Rajasthan: ['Jaipur', 'Jodhpur', 'Udaipur', 'Bikaner', 'Kota'],
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
  Gujarat: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'],
  Delhi: ['New Delhi'],
  Karnataka: ['Bengaluru', 'Mysuru', 'Hubli'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Noida', 'Agra'],
  'West Bengal': ['Kolkata', 'Howrah'],
  Punjab: ['Amritsar', 'Ludhiana', 'Chandigarh'],
  Telangana: ['Hyderabad', 'Warangal'],
};

export const EDUCATION_LEVELS = [
  'High School', "Bachelor's Degree", "Master's Degree", 'MBA', 'MBBS/MD', 'CA/CS/CFA', 'PhD', 'Diploma', 'B.Tech/B.E.', 'M.Tech/M.E.',
];

export const OCCUPATIONS = [
  'Software Engineer', 'Doctor', 'Chartered Accountant', 'Business Owner', 'Teacher/Professor', 'Civil Servant (Govt.)',
  'Lawyer', 'Banker', 'Architect', 'Marketing Manager', 'Designer', 'Entrepreneur', 'Consultant', 'Data Scientist', 'Not Working',
];

export const HOBBIES = [
  'Travelling', 'Reading', 'Cooking', 'Music', 'Dancing', 'Yoga', 'Photography', 'Movies', 'Sports', 'Painting', 'Gardening', 'Volunteering',
];

export const MARITAL_STATUSES = ['Never Married', 'Divorced', 'Widowed', 'Awaiting Divorce'] as const;

export const EMPLOYED_IN = ['Private', 'Government', 'Business', 'Self Employed', 'Not Working'] as const;

export const DIETS = ['Vegetarian', 'Non-Vegetarian', 'Eggetarian', 'Vegan'] as const;

export const FAMILY_STATUS = ['Middle Class', 'Upper Middle Class', 'Rich', 'Affluent'] as const;
