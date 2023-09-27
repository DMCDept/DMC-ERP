using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace DMC_System
{
    public partial class App : iCore.Web.Base.iMaster
    {
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        protected void Page_Load(object sender, EventArgs e)
        {
            languages = new iCore.Settings.Languages(Hallmark);
            if (!IsPostBack)
                languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            this.DataBind();
        }
    }
}