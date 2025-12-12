// constants
const loadUrl = `https://mec402.boisestate.edu/csclasses/cs402/project/loadjson.php`;
const saveUrl = `https://mec402.boisestate.edu/csclasses/cs402/project/savejson.php`;

// objects
export type ActivityItem = {
  id: string;
  type: 'walk' | 'run' | 'hike';
  date: string;
  duration: string;
  distance: string;
  title?: string;
  note?: string;
};

// Save a new activity
export async function saveActivity(
  user: string,
  activity: ActivityItem
): Promise<boolean> {
  try {
    // Load existing data first
    const loadResponse = await fetch(
      `${loadUrl}?user=${encodeURIComponent(user)}`
    );
    const existingData = ((await loadResponse.json()) as ActivityItem[]) || [];

    const updatedData = [...existingData, activity];

    const saveResponse = await fetch(
      `${saveUrl}?user=${encodeURIComponent(user)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      }
    );

    if (!saveResponse.ok)
      throw new Error(`Server returned ${saveResponse.status}`);
    return true;
  } catch (error) {
    console.error('Error saving activity:', error);
    return false;
  }
}

// load all activities
export async function loadActivities(
  user: string
): Promise<ActivityItem[] | null> {
  try {
    const response = await fetch(`${loadUrl}?user=${encodeURIComponent(user)}`);
    if (!response.ok) throw new Error(`Server returned ${response.status}`);
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error loading activities:', error);
    return null;
  }
}

// clear all data
export async function clearActivities(user: string): Promise<boolean> {
  try {
    const saveResponse = await fetch(
      `${saveUrl}?user=${encodeURIComponent(user)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify([]), // save an empty array
      }
    );

    if (!saveResponse.ok)
      throw new Error(`Server returned ${saveResponse.status}`);
    return true;
  } catch (error) {
    console.error('Error clearing activities:', error);
    return false;
  }
}

export async function createUser(user: string): Promise<boolean> {
  try {
    const response = await fetch(`${saveUrl}?user=${encodeURIComponent(user)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify([]), // initialize with empty activity list
    });
    return response.ok;
  } catch (error) {
    console.error('Error creating user:', error);
    return false;
  }
}
