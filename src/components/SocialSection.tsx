import { InstagramLogo } from "./InstagramLogo";
import { TikTokLogo } from "./TikTokLogo";
import { SocialButton } from "./SocialButton";

import './social-button.css'
import { LinkedInLogo } from "./LinkedinLogo";

export function SocialSection () {
    return (
        <div className="social-links">
            <SocialButton url="https://www.instagram.com/giozaos/" title="Instagram">
                <InstagramLogo/>                
            </SocialButton>
            <SocialButton url="https://www.tiktok.com/@ogiozao" title="Tiktok">
                <TikTokLogo />
            </SocialButton>
            <SocialButton url="https://www.linkedin.com/in/giovannigas" title="Linkedin">
                <LinkedInLogo />
            </SocialButton>
            


        </div>
    );
}