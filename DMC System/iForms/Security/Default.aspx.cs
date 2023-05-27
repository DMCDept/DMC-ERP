using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.Xml;


namespace DMC_System.iForms.Security
{
    public partial class Default : iCore.Web.Base.iPage
    {
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        protected void Page_Init(object sender, EventArgs e)
        {
            languages = new iCore.Settings.Languages(Hallmark);
            if (!IsPostBack)
                languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            if (this.RouteData.Values["Module"] == null && this.Request.QueryString["Module"] == null)
                this.Response.Redirect("~");
        }


        protected void Page_Load(object sender, EventArgs e)
        {
            //if(this.RouteData.Values["Module"] == null && this.Request.QueryString["Module"] == null)
            //    this.Response.Redirect("~");
        }
    }
}