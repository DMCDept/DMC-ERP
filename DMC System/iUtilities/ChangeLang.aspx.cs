using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace DMC_System.iUtilities
{
    public partial class ChangeLang : System.Web.UI.Page
    {
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        string LangCode = "en-US";
        string Direction = "ltr";
        iCore.Settings.Languages languages;

        protected void Page_Load(object sender, EventArgs e)
        {
            languages = new iCore.Settings.Languages(Hallmark);
            languages.ReadCookies(out LangCode, out Direction);

            if (this.Request.QueryString["Lang"] != null)
            {
                LangCode = this.Request.QueryString["Lang"];
                ChangeLanguage();
            }
            else
            {
                this.Response.Redirect("~");
            }


            this.Response.Redirect(this.Request.UrlReferrer.AbsoluteUri);
        }


        void ChangeLanguage()
        {
            
            

            bool IsExist = true;
            IsExist = languages.Exists(LangCode);

            if (IsExist)
            {
                Direction = languages.GetDirectionByCode(LangCode);
                languages.WriteCookies(LangCode, Direction);
                return;
            }

            LangCode = "en-US";
            Direction = "ltr";

            languages.WriteCookies(LangCode, Direction);

        }
    }
}