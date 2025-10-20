import React, { createContext, useState } from 'react';

type ProfilePicContextType = {
  profilePic: string | null;
  setProfilePic: (uri: string | null) => void;
};

export const ProfilePicContext = createContext<ProfilePicContextType>({
  profilePic: null,
  setProfilePic: () => {},
});

export const ProfilePicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profilePic, setProfilePic] = useState<string | null>(null);
  return (
    <ProfilePicContext.Provider value={{ profilePic, setProfilePic }}>
      {children}
    </ProfilePicContext.Provider>
  );
};
