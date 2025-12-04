import React from 'react';

export const Socials: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-surface-light dark:bg-surface-dark transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center items-center mb-6">
          <span className="w-16 h-px bg-border-light dark:bg-border-dark"></span>
          <span className="material-icons text-primary-green mx-4">spa</span>
          <span className="w-16 h-px bg-border-light dark:bg-border-dark"></span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-text-light dark:text-text-dark">
          Social Media
        </h2>
        <div className="flex justify-center items-center gap-6 sm:gap-8">
          <a
            className="social-icon w-12 h-12 flex items-center justify-center rounded-full"
            href="#"
            style={{ border: "2px solid #1877F2" }}
            aria-label="Facebook"
          >
            <img
              alt="Facebook logo"
              className="w-6 h-6"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2y6bbp0ciR8z6a9U2wP-0XkHPU-Dh7VEpIMVq2VdPSFXI0wAtjhtyivtTadXZh_FBSDr64T2RQGV0xZcJ_kOmAxTtce22BBqNtn4BZXbEPgI373XEq1ysKZ0uddqGOokhesIEh8aPBPc5HJ8r3m87wIV3N4A5sSK8g1-ITy_RBo_snt_3ez-pOph1ilC02dUUdVyW-kbqJMOa9k4Ltu-f9MzmKn42wL-fKJbX_PLMLaONpN9HVx5KZNHReypC2fcF7nDvKQYiQyE"
            />
          </a>
          <a
            className="social-icon w-12 h-12 flex items-center justify-center rounded-full"
            href="#"
            style={{ border: "2px solid #FF0000" }}
            aria-label="YouTube"
          >
            <img
              alt="YouTube logo"
              className="w-6 h-6"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuzUsJSJJ-rrIpcdKGG08j5s68LpF3p3cKPOK590tftbesTAWwDbysdGO6RdlnVxtctV4m5EM8cMyf1Ghqh-U0h-px6DypIq_aY9FzcpXERqlvVd6mM2yj9_zpK9NfF0ZhhhB1FLUmRft2OeG_nz-SbUy7WESKHdxbDmAeo2mt8j06oToKAWidr9hVXUPcEX5x18I_0yzhwxk0p1laxfBNXXlU-U2teJngOAVicgGf8IfJZ6Ph0_dfvHWU0WiIjcxU_03c2qDLsxU"
            />
          </a>
          <a
            className="social-icon w-12 h-12 flex items-center justify-center rounded-full"
            href="#"
            style={{ border: "2px solid #C13584" }}
            aria-label="Instagram"
          >
            <img
              alt="Instagram logo"
              className="w-6 h-6"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_Dw034dlHL6h9KfEsmRTIHH2cWAmICxP_hCnMjaf9FqCpja9KAXKPPXnxBuFTPxxdQrnPOXd2WxHo-U4Q52aLrhtBPuZHEN9BYuxQM07gwqa1R_DPU48K57eZawhLwgHeJb3_d0f_bPMNoTeS7cVrRkng2KcDZFnB5vWTxjp_XuVKZrcIqNVXnkhqInf01opfQpXNmPXe9UQyZ-Z3diowcUDWCcFJuFinTF1n7i_Vb_b0kbwHksFG_JUC4cKuYmjLfq8LsY7lsH8"
            />
          </a>
          <a
            className="social-icon w-12 h-12 flex items-center justify-center rounded-full"
            href="#"
            style={{ border: "2px solid #010101" }}
            aria-label="TikTok"
          >
            <img
              alt="TikTok logo"
              className="w-6 h-6"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGsOhdWeig1sAB2Pv0GU95WjyTf3JNWlFvKTgs1JXoCyo0BXxFVhZ9M6rl3IE9qS7N6HaOqvJjx5VBZFf1x9UCI3kGKk50jaO-sRHa4cpdpM7_WBMfwu-RWm3WVdPVMXm_cPubwViwleBjIpVAmNeKFeHZ_mYjE1T2WhudDMV7uZtuZa1kuAxc7Z77KKz5uDMONcHQwNL2vdHSPRHCTGFmovMFltoOUnHRlT30-SAwrEPq2k1cyNCxSaA5mt1hN4a1v2kEBCQQ0XI"
            />
          </a>
        </div>
      </div>
    </section>
  );
};