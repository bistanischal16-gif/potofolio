import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SETTINGS,
  DEFAULT_SKILLS,
} from '@/config/defaultData';
import { getProfile } from '@/services/profileService';
import { getPublishedProjects } from '@/services/projectService';
import { getSettings } from '@/services/settingsService';
import { getSkills } from '@/services/skillService';
import { ProfileData, ProjectItem, SkillItem, WebsiteSettings } from '@/types';

interface SiteDataContextValue {
  profile: ProfileData;
  settings: WebsiteSettings;
  skills: SkillItem[];
  projects: ProjectItem[];
  loading: boolean;
  refreshSiteData: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | undefined>(undefined);

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [settings, setSettings] = useState<WebsiteSettings>(DEFAULT_SETTINGS);
  const [skills, setSkills] = useState<SkillItem[]>(DEFAULT_SKILLS);
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [loading, setLoading] = useState(true);

  const refreshSiteData = useCallback(async () => {
    try {
      const [profileRes, settingsRes, skillsRes, projectsRes] = await Promise.all([
        getProfile(),
        getSettings(),
        getSkills(),
        getPublishedProjects(),
      ]);
      setProfile(profileRes);
      setSettings(settingsRes);
      setSkills(skillsRes);
      setProjects(projectsRes);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteDataContext.Provider
      value={{ profile, settings, skills, projects, loading, refreshSiteData }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used within SiteDataProvider');
  return ctx;
}
