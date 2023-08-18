using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using System.Drawing;
using DMC_System.iServices.Core.Pos;
using System.Net;
using System.Reflection.Emit;
using System.Runtime.InteropServices.ComTypes;
using DMC_System.iServices.Core.Gld;
using System.Runtime.InteropServices;

namespace DMC_System.iServices.Core.Pos
{
    /// <summary>
    /// Summary description for Items
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Items : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Items()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        
        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetOrigin(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? ExtensionQID = null;
            if (Data[1].Length != 0)
                ExtensionQID = new Guid(Data[1]);


            System.Guid? TypeQID = null;
            if (Data[2].Length != 0)
                TypeQID = new Guid(Data[2]);


            System.Guid? CategoryQID = null;
            if (Data[3].Length != 0)
                CategoryQID = new Guid(Data[3]);

            System.Guid? ClassQID = null;
            if (Data[4].Length != 0)
                ClassQID = new Guid(Data[4]);

            System.Guid? UomQID = null;
            if (Data[5].Length != 0)
                UomQID = new Guid(Data[5]);

            System.Guid? PackageQID = null;
            if (Data[6].Length != 0)
                PackageQID = new Guid(Data[6]);

            System.Guid? TaxQID = null;
            if (Data[7].Length != 0)
                TaxQID = new Guid(Data[7]);

            System.Guid? iAccountQID = null;
            if (Data[8].Length != 0)
                iAccountQID = new Guid(Data[8]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Items Items = new iCore.Pos.POS_Items(Hallmark);
            
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Items.GetOrigin(
                    iQID,
                    ExtensionQID,
                    TypeQID,
                    CategoryQID,
                    ClassQID,
                    UomQID,
                    PackageQID,
                    TaxQID,
                    iAccountQID);
                    iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetView(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? ExtensionQID = null;
            if (Data[1].Length != 0)
                ExtensionQID = new Guid(Data[1]);


            System.Guid? TypeQID = null;
            if (Data[2].Length != 0)
                TypeQID = new Guid(Data[2]);


            System.Guid? CategoryQID = null;
            if (Data[3].Length != 0)
                CategoryQID = new Guid(Data[3]);

            System.Guid? ClassQID = null;
            if (Data[4].Length != 0)
                ClassQID = new Guid(Data[4]);

            System.Guid? UomQID = null;
            if (Data[5].Length != 0)
                UomQID = new Guid(Data[5]);

            System.Guid? PackageQID = null;
            if (Data[6].Length != 0)
                PackageQID = new Guid(Data[6]);

            System.Guid? TaxQID = null;
            if (Data[7].Length != 0)
                TaxQID = new Guid(Data[7]);

            System.Guid? iAccountQID = null;
            if (Data[8].Length != 0)
                iAccountQID = new Guid(Data[8]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Items Items = new iCore.Pos.POS_Items(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Items.GetView(
                    iQID,
                    ExtensionQID,
                    TypeQID,
                    CategoryQID,
                    ClassQID,
                    UomQID,
                    PackageQID,
                    TaxQID,
                    iAccountQID);
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Items_Sp_Qry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? ExtensionQID = null;
            if (Data[1].Length != 0)
                ExtensionQID = new Guid(Data[1]);

            System.Guid? TypeQID = null;
            if (Data[2].Length != 0)
                TypeQID = new Guid(Data[2]);

            System.Guid? CategoryQID = null;
            if (Data[3].Length != 0)
                CategoryQID = new Guid(Data[3]);

            System.Guid? ClassQID = null;
            if (Data[4].Length != 0)
                ClassQID = new Guid(Data[4]);

            System.Guid? UomQID = null;
            if (Data[5].Length != 0)
                CategoryQID = new Guid(Data[5]);

            System.Guid? PackageQID = null;
            if (Data[6].Length != 0)
                PackageQID = new Guid(Data[6]);

            System.Guid? TaxQID = null;
            if (Data[7].Length != 0)
                TaxQID = new Guid(Data[7]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[8].Length != 0)
                Top = Data[8];

            System.String Where = null;
            if (Data[9].Length != 0)
                Where = Data[9];


            System.String Keyword = null;
            if (Data[10].Length != 0)
                Keyword = Data[10];


            System.String Order = null;
            if (Data[11].Length != 0)
                Order = Data[11];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Pos.POS_Items Items = new iCore.Pos.POS_Items(Hallmark);


            #region Items
            try
            {
                #region POS_Items_Sp_Qry  
                Items.POS_Items_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    ExtensionQID,
                                                    TypeQID,
                                                    CategoryQID,
                                                    ClassQID,
                                                    UomQID,
                                                    PackageQID,
                                                    TaxQID,
                                                    iAccountQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    Top,
                                                    Where,
                                                    Keyword,
                                                    Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Items.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Items.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion

            #region TotalRecordsNo
            int TotalRecordsNo = Items.POS_Items_Fn_Count(null);
            int? RecordsNo = iAffectedRowsNo;
            var iAccountName = iAcc["Name"];
            #endregion

            #region RecordsNo
            int? ResultOfRecords = 0;
            Items.POS_Items_Sp_Qry
            (ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
            iQID,
            ExtensionQID,
            TypeQID,
            CategoryQID,
            ClassQID,
            UomQID,
            PackageQID,
            TaxQID, 
            iAccountQID,
            iUser,
            ref iMessage,
            ref iMessageText,
            Top,
            Where,
            Keyword,
            Order);
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();
            result += ",\n\"iAccountName\":\"";
            result += iAccountName.ToString() + "\"";
            result += ",\n\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

       
        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Items_Sp_Ins(string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1].Length != 0)
                iUID = Data[1];

            System.Int32? ID = null;
            if (Data[2].Length != 0)
                ID = Convert.ToInt32(Data[2]);

            System.String Name = null;
            if (Data[3].Length != 0)
                Name = Data[3];

            System.String Description = null;
            if (Data[4].Length != 0)
                Description = Data[4];
            
            System.String ImageUrl = null;
            if (Data[5].Length != 0)
                ImageUrl = Data[5];

            System.Guid? ExtensionQID = null;
            if (Data[6].Length != 0)
                ExtensionQID = new Guid(Data[6]);

            System.Boolean? HasOriginNumber = null;
            if (Data[7].Length != 0)
                HasOriginNumber = Convert.ToBoolean(Data[7]);

            System.String OriginNumberRegEx = null;
            if (Data[8].Length != 0)
                OriginNumberRegEx = Data[8];

            System.Boolean? HasBatch = null;
            if (Data[9].Length != 0)
                HasBatch = Convert.ToBoolean(Data[9]);

            System.Guid? TypeQID = null;
            if (Data[10].Length != 0)
                TypeQID = new Guid(Data[10]);

            System.Guid? CategoryQID = null;
            if (Data[11].Length != 0)
                CategoryQID = new Guid(Data[11]);


            System.Guid? ClassQID = null;
            if (Data[12].Length != 0)
                ClassQID = new Guid(Data[12]);

            System.Guid? UomQID = null;
            if (Data[13].Length != 0)
                UomQID = new Guid(Data[13]);

            System.Guid? PackageQID = null;
            if (Data[14].Length != 0)
                PackageQID = new Guid(Data[14]);

            System.Byte? Decimal = null;
            if (Data[15].Length != 0)
                Decimal = Convert.ToByte(Data[15]);

            System.Byte? NumberOfValues = null;
            if (Data[16].Length != 0)
                NumberOfValues = Convert.ToByte(Data[16]);


            System.Decimal? Value1 = null;
            if (Data[17].Length != 0)
                Value1 = Convert.ToDecimal(Data[17]);

            System.Decimal? Value2 = null;
            if (Data[18].Length != 0)
                Value2 = Convert.ToDecimal(Data[18]);

            System.Decimal? Value3 = null;
            if (Data[19].Length != 0)
                Value3 = Convert.ToDecimal(Data[19]);

            System.Guid? TaxQID = null;
            if (Data[20].Length != 0)
                TaxQID = new Guid(Data[20]);

            System.Boolean? IsTaxFree = null;
            if (Data[21].Length != 0)
                IsTaxFree = Convert.ToBoolean(Data[21]);

            System.Decimal? MaxQuantity = null;
            if (Data[22].Length != 0)
                MaxQuantity = Convert.ToDecimal(Data[22]);

            System.Decimal? MinQuantity = null;
            if (Data[23].Length != 0)
                MinQuantity = Convert.ToDecimal(Data[23]);

            System.Int16? GenerateDayCount = null;
            if (Data[24].Length != 0)
                GenerateDayCount = Convert.ToInt16(Data[24]);

            System.Boolean? IsStoped = null;
            if (Data[25].Length != 0)
                IsStoped = Convert.ToBoolean(Data[25]);

            System.String GPC = null;
            if (Data[26].Length != 0)
                GPC = Data[26];

            System.String GS1 = null;
            if (Data[27].Length != 0)
                GS1 = Data[27];



            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Items Items = new iCore.Pos.POS_Items(Hallmark);

           try
            {
                #region POS_Items_Sp_Ins  
                Items.POS_Items_Sp_Ins(
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ref iQID,
                                                    iUID,
                                                    ID,
                                                    Name,
                                                    Description,
                                                    ImageUrl,
                                                    ExtensionQID,
                                                    HasOriginNumber,
                                                    OriginNumberRegEx,
                                                    HasBatch,
                                                    TypeQID,
                                                    CategoryQID,
                                                    ClassQID,
                                                    UomQID,
                                                    PackageQID,
                                                    Decimal,
                                                    NumberOfValues,
                                                    Value1,
                                                    Value2,
                                                    Value3,
                                                    TaxQID,
                                                    IsTaxFree,
                                                    MaxQuantity,
                                                    MinQuantity,
                                                    GenerateDayCount,
                                                    IsStoped,
                                                    GPC,
                                                    GS1,
                                                    iAccountQID,
                                                    iEntry,
                                                    iEntryTime,
                                                    iEntrySystem,
                                                    iEntryDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_POS_Att_Items_Qry(iQID,ExtensionQID,TypeQID,CategoryQID,ClassQID,UomQID,PackageQID,TaxQID);
            result += "\n}";
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Items_Sp_Upd(string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1].Length != 0)
                iUID = Data[1];

            System.Int32? ID = null;
            if (Data[2].Length != 0)
                ID = Convert.ToInt32(Data[2]);

            System.String Name = null;
            if (Data[3].Length != 0)
                Name = Data[3];

            System.String Description = null;
            if (Data[4].Length != 0)
                Description = Data[4];

            System.String ImageUrl = null;
            if (Data[5].Length != 0)
                ImageUrl = Data[5];

            System.Guid? ExtensionQID = null;
            if (Data[6].Length != 0)
                ExtensionQID = new Guid(Data[6]);

            System.Boolean? HasOriginNumber = null;
            if (Data[7].Length != 0)
                HasOriginNumber = Convert.ToBoolean(Data[7]);

            System.String OriginNumberRegEx = null;
            if (Data[8].Length != 0)
                OriginNumberRegEx = Data[8];

            System.Boolean? HasBatch = null;
            if (Data[9].Length != 0)
                HasBatch = Convert.ToBoolean(Data[9]);

            System.Guid? TypeQID = null;
            if (Data[10].Length != 0)
                TypeQID = new Guid(Data[10]);

            System.Guid? CategoryQID = null;
            if (Data[11].Length != 0)
                CategoryQID = new Guid(Data[11]);


            System.Guid? ClassQID = null;
            if (Data[12].Length != 0)
                ClassQID = new Guid(Data[12]);

            System.Guid? UomQID = null;
            if (Data[13].Length != 0)
                UomQID = new Guid(Data[13]);

            System.Guid? PackageQID = null;
            if (Data[14].Length != 0)
                PackageQID = new Guid(Data[14]);

            System.Byte? Decimal = null;
            if (Data[15].Length != 0)
                Decimal = Convert.ToByte(Data[15]);

            System.Byte? NumberOfValues = null;
            if (Data[16].Length != 0)
                NumberOfValues = Convert.ToByte(Data[16]);


            System.Decimal? Value1 = null;
            if (Data[17].Length != 0)
                Value1 = Convert.ToDecimal(Data[17]);

            System.Decimal? Value2 = null;
            if (Data[18].Length != 0)
                Value2 = Convert.ToDecimal(Data[18]);

            System.Decimal? Value3 = null;
            if (Data[19].Length != 0)
                Value3 = Convert.ToDecimal(Data[19]);

            System.Guid? TaxQID = null;
            if (Data[20].Length != 0)
                TaxQID = new Guid(Data[20]);

            System.Boolean? IsTaxFree = null;
            if (Data[21].Length != 0)
                IsTaxFree = Convert.ToBoolean(Data[21]);

            System.Decimal? MaxQuantity = null;
            if (Data[22].Length != 0)
                MaxQuantity = Convert.ToDecimal(Data[22]);

            System.Decimal? MinQuantity = null;
            if (Data[23].Length != 0)
                MinQuantity = Convert.ToDecimal(Data[23]);

            System.Int16? GenerateDayCount = null;
            if (Data[24].Length != 0)
                GenerateDayCount = Convert.ToInt16(Data[24]);

            System.Boolean? IsStoped = null;
            if (Data[25].Length != 0)
                IsStoped = Convert.ToBoolean(Data[25]);

            System.String GPC = null;
            if (Data[26].Length != 0)
                GPC = Data[26];

            System.String GS1 = null;
            if (Data[27].Length != 0)
                GS1 = Data[27];




            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Items Items = new iCore.Pos.POS_Items(Hallmark);

            try
            {
                #region POS_Items_Sp_Upd  
                Items.POS_Items_Sp_Upd(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    iQID,
                                                    iUID,
                                                    ID,
                                                    Name,
                                                    Description,
                                                    ImageUrl,
                                                    ExtensionQID,
                                                    HasOriginNumber,
                                                    OriginNumberRegEx,
                                                    HasBatch,
                                                    TypeQID,
                                                    CategoryQID,
                                                    ClassQID,
                                                    UomQID,
                                                    PackageQID,
                                                    Decimal,
                                                    NumberOfValues,
                                                    Value1,
                                                    Value2,
                                                    Value3,
                                                    TaxQID,
                                                    IsTaxFree,
                                                    MaxQuantity,
                                                    MinQuantity,
                                                    GenerateDayCount,
                                                    IsStoped,
                                                    GPC,
                                                    GS1,
                                                    iAccountQID,
                                                    iEntry,
                                                    iEntryTime,
                                                    iEntrySystem,
                                                    iEntryDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";
            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Items_Sp_Del(string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);


            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Boolean? iDeleteRelatedData = null;
            System.Int32? iReference = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            #endregion

            iCore.Pos.POS_Items Items = new iCore.Pos.POS_Items(Hallmark);

            try
            {
                #region POS_Items_Sp_Del  
                Items.POS_Items_Sp_Del(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    iDeleteRelatedData,
                                                    iReference);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";
            return result;
        }


        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "iQID": result = true; break;
                //case "LanguageCultureQID": result = true; break;
                //case "ObjectID": result = false; break;
                //case "Key1St": result = true; break;
                //case "Key2Nd": result = true; break;
                //case "Key3Rd": result = true; break;
                //case "Key4Th": result = true; break;
                //case "KeyOther": result = true; break;
                case "ColumnName": result = true; break;
                case "DataText": result = true; break;
                //case "LanguageCultureQID_Name": result = true; break;
                case "LanguageCultureQID_iUID": result = true; break;
                //case "iAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "ID": result = true; break;
                case "Name": result = true; break;
                case "Description": result = true; break;
                case "ImageUrl": result = true; break;
                case "ExtensionQID": result = true; break;
                case "HasOriginNumber": result = true; break;
                case "OriginNumberRegEx": result = true; break;
                case "HasBatch": result = true; break;
                case "TypeQID": result = true; break;
                case "CategoryQID": result = true; break;
                case "ClassQID": result = true; break;
                case "UomQID": result = true; break;
                case "PackageQID": result = true; break;
                case "Decimal": result = true; break;
                case "NumberOfValues": result = true; break;
                case "Value1": result = true; break;
                case "Value2": result = true; break;
                case "Value3": result = true; break;
                case "TaxQID": result = true; break;
                case "IsTaxFree": result = true; break;
                case "MaxQuantity": result = true; break;
                case "MinQuantity": result = true; break;
                case "GenerateDayCount": result = true; break;
                case "IsStoped": result = true; break;
                case "GPC": result = true; break;
                case "GS1": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "AccountantQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        string Get_POS_Att_Items_Qry(System.Guid? iQID, System.Guid? ExtensionQID, System.Guid? TypeQID, System.Guid? CategoryQID, System.Guid? ClassQID, System.Guid? UomQID, System.Guid? PackageQID, System.Guid? TaxQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;


            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Items Items = new iCore.Pos.POS_Items(Hallmark);


            try
            {
                Items.POS_Items_Sp_Qry(
                                    ref iAffectedRowsNo,
                                    iSession,
                                    iLang,
                                    ref iProcess,
                                    iQID,
                                    ExtensionQID,
                                    TypeQID,
                                    CategoryQID,
                                    ClassQID,
                                    UomQID,
                                    PackageQID,
                                    TaxQID,
                                    iAccountQID,
                                    iUser,
                                    ref iMessage,
                                    ref iMessageText,
                                    Top,
                                    Where,
                                    Keyword,
                                    Order);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Items.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Items.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }
    }
}
