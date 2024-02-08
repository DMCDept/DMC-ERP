using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using System.Xml.Linq;
using System.Text;
using System.Threading.Tasks;
using System.IO;
using System.Drawing;
using System.Drawing.Imaging;
using System.Reflection.Emit;
using DMC_System.iServices.Core.Sal;
using DMC_System.iServices.Core.Wrm;
using System.Web.Services.Description;
using DMC_System.iServices.Users;
using iCore.GLD;
using System.Diagnostics;
using System.Runtime.CompilerServices;
using System.Runtime.Remoting.Messaging;
using System.ServiceModel.Channels;
using iCore.Web.ToJson;

namespace DMC_System.iServices.Core.Pos
{
    /// <summary>
    /// Summary description for attatch (Uploading File)
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class attatch : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        //string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public string NoofRecord { get; private set; }

        public attatch()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string UploadAttachment()
        {
            string result = "";

            System.String iLang = this.LanguageCode;
            System.Guid? iSession = null;
            System.Int32? iProcess = null;

            int v = HttpContext.Current.Request.Form.Keys.Count;
            string[] Value = new string[v];

            for (int V = 0; V < v; V++)
            {
                Value[V] = HttpContext.Current.Request.Form[V];
            }

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Value[0];
            string ClientMachineName = Value[1];
            string UserName = Value[2].Trim();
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

            System.String iEntry = HttpContext.Current.User.Identity.Name;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "iPos-Price-Tiers-History";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String orignalVirtualPath = "/iForms/POS/Price_Tiers_History/Files";
            System.String VirtualPath = orignalVirtualPath;


            HttpFileCollection files = HttpContext.Current.Request.Files;
            iCore.Pos.POS_Price_Tiers_History Price_Tiers_History = new iCore.Pos.POS_Price_Tiers_History(Hallmark);

            VirtualPath = HttpContext.Current.Server.MapPath(VirtualPath);

            System.IO.DirectoryInfo directoryInfo = new DirectoryInfo(VirtualPath);

            if (!directoryInfo.Exists)
                directoryInfo.Create();

            HttpPostedFile file = files[0];
            string fname;

            // Checking for Internet Explorer  
            if (HttpContext.Current.Request.Browser.Browser.ToUpper() == "IE" ||
                HttpContext.Current.Request.Browser.Browser.ToUpper() == "INTERNETEXPLORER")
            {
                string[] testfiles = file.FileName.Split(new char[] { '\\' });
                fname = testfiles[testfiles.Length - 1];
            }
            else
            {
                fname = file.FileName;
            }


            // Get the complete folder path and store the file inside it.
            System.IO.FileInfo info = new System.IO.FileInfo(fname);

            string filename = directoryInfo + ".csv";

            //fname = HttpContext.Current.Server.MapPath(filename);

            info = new System.IO.FileInfo(filename);

            if (info.Exists)
                info.Delete();

            file.SaveAs(filename);


            System.Guid? iAccountQID = null;
            System.Guid? ItemQID = null;
            System.Guid? PriceQID = null;
            System.DateTime? FromDateTime = null;
            System.DateTime? ToDateTime = null;
            try
            {
                string[] csvlines = System.IO.File.ReadAllLines(filename);
                for (int i = 1; i < csvlines.Length; i++)
                {
                    string[] rowData = csvlines[i].Split(',');

                    System.String Item_iUID = null;
                    if (rowData[0].Length != 0)
                    {
                        Item_iUID = rowData[0];
                    }

                    System.String ItemQID_Name = null;
                    if (rowData[1].Length != 0)
                    {
                        ItemQID_Name = rowData[1];
                    }

                    ItemQID = GetItemQID(Item_iUID, ItemQID_Name);

                    System.String Price_iUID = null;
                    if (rowData[2].Length != 0)
                    {
                        System.String Price_iUID_Bef = rowData[2];
                        int Prices_iUID = Convert.ToInt32(Price_iUID_Bef);
                        if (Prices_iUID < 10)
                            Price_iUID = "0" + Prices_iUID;
                        else
                            Price_iUID = Convert.ToString(Prices_iUID);
                    }

                    System.String PriceQID_Description = null;
                    if (rowData[3].Length != 0)
                    {
                        PriceQID_Description = rowData[3];
                    }

                    PriceQID = GetPriceQID(Price_iUID, PriceQID_Description);

                    FromDateTime = null;
                    if (rowData[4].Length != 0)
                    {
                        string[] date = rowData[4].Split('-');
                        try
                        {
                            //03-10-23
                            //2023-10-03
                            int d = Convert.ToInt32(date[2]);
                            int m = Convert.ToInt32(date[1]);
                            string year = date[0];
                            int y = Convert.ToInt32(year);
                            FromDateTime = new DateTime(y, m, d);
                        }
                        catch { continue; }
                    }


                    ToDateTime = null;
                    if (rowData[5].Length != 0)
                    {
                        //string[] date = rowData[6].Split('/');
                        string[] date = rowData[5].Split('-');
                        try
                        {
                            //25-10-23
                            //2023-10-25
                            int d = Convert.ToInt32(date[2]);
                            int m = Convert.ToInt32(date[1]);
                            string year =  date[0];
                            int y = Convert.ToInt32(year);
                            ToDateTime = new DateTime(y, m, d);
                        }
                        catch { continue; }
                    }

                    System.String CurrencyQID_Name = null;
                    if (rowData[6].Length != 0)
                    {
                        CurrencyQID_Name = rowData[6];
                    }

                    System.Decimal? OldPrice = null;
                    if (rowData[7].Length != 0)
                        OldPrice = Convert.ToDecimal(rowData[7]);


                    System.Decimal? Price = null;
                    if (rowData[8].Length != 0)
                        Price = Convert.ToDecimal(rowData[8]);


                    System.Decimal? LocalPrice = null;
                    if (rowData[9].Length != 0)
                        LocalPrice = Convert.ToDecimal(rowData[9]);


                    System.Decimal? MinimumPrice = null;
                    if (rowData[10].Length != 0)
                        MinimumPrice = Convert.ToDecimal(rowData[10]);


                    System.Decimal? MaximumPrice = null;
                    if (rowData[11].Length != 0)
                        MaximumPrice = Convert.ToDecimal(rowData[11]);


                    System.Decimal? MaximumDiscount = null;
                    if (rowData[12].Length != 0)
                        MaximumDiscount = Convert.ToDecimal(rowData[12]);

                    System.String View = null;
                    if (rowData[13].Length != 0)
                    {
                        View = rowData[13];
                    }

                    //System.String BarCode_BarCode = null;
                    //if (rowData[13].Length != 0)
                    //{
                    //    BarCode_BarCode = rowData[13];
                    //}
                    //System.String ExtensionQID_Name = null;
                    //if (rowData[14].Length != 0)
                    //{
                    //    ExtensionQID_Name = rowData[14];
                    //}
                    //System.String ValueQID_Name = null;
                    //if (rowData[15].Length != 0)
                    //{
                    //    ValueQID_Name = rowData[15];
                    //}
                    //System.String ValueQID_iEntryTime = null;
                    //if (rowData[16].Length != 0)
                    //{
                    //    ValueQID_iEntryTime = rowData[16];
                    //}
                    //System.String PackageQID_Name = null;
                    //if (rowData[17].Length != 0)
                    //{
                    //    PackageQID_Name = rowData[17];
                    //}
                    //System.String PackageQID_iEntryTime = null;
                    //if (rowData[18].Length != 0)
                    //{
                    //    PackageQID_iEntryTime = rowData[18];
                    //}
                    //System.String UomQID_Name = null;
                    //if (rowData[19].Length != 0)
                    //{
                    //    UomQID_Name = rowData[19];
                    //}
                    //System.String UomQID_iEntryTime = null;
                    //if (rowData[20].Length != 0)
                    //{
                    //    UomQID_iEntryTime = rowData[20];
                    //}

                    //System.String CopyID_OriginNumber = null;
                    //if (rowData[21].Length != 0)
                    //{
                    //    CopyID_OriginNumber = rowData[21];
                    //}

                    //System.Guid? ItemQID = null;
                    //ItemQID = null;
                    //if (rowData[22] != null && rowData[22].Length != 0)
                    //    ItemQID = new Guid(rowData[22]);

                    ////System.Guid? PriceQID = null;
                    //PriceQID = null;
                    //if (rowData[23] != null && rowData[23].Length != 0)
                    //    PriceQID = new Guid(rowData[23]);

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

                    System.String BarCode = null;
                    System.Guid? UomQID = null;
                    System.Guid? PackageQID = null;
                    System.Guid? ExtensionQID = null;
                    System.Guid? ValueQID = null;
                    System.Int32? CopyID = null;
                    System.Guid? CurrencyQID = null;
                    System.String iUser = UserName;

                    var POS_Price_Tiers_History_Exists = CheckIfPOS_Price_Tiers_History_Exists_Qry(ItemQID, PriceQID, FromDateTime, ToDateTime, iAccountQID);
                    if (!POS_Price_Tiers_History_Exists)
                    {
                        try
                        {
                            Price_Tiers_History.POS_Price_Tiers_History_Sp_Ins(
                               iSession,
                               iLang,
                               ref iProcess,
                                 ItemQID,
                                PriceQID,
                                FromDateTime,
                                ToDateTime,
                                BarCode,
                                UomQID,
                                PackageQID,
                                ExtensionQID,
                                ValueQID,
                                CopyID,
                                CurrencyQID,
                                OldPrice,
                                Price,
                                LocalPrice,
                                MinimumPrice,
                                MaximumPrice,
                                MaximumDiscount,
                               iAccountQID,
                               iEntry,
                               iEntryTime,
                               iEntrySystem,
                               iEntryDevice,
                               iUser,
                               ref iMessage,
                               ref iMessageText);
                        }
                        catch (Exception e)
                        {
                            result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                            return result;

                        }
                    }
                    else
                    {
                        string message = "The Records you're inserting already exist";
                        result = "{\"iClass\":\"Warning\", \"iMessage\":\"" + message + "\"}";
                        return result;
                    }




                }

                iMessageText = "Number of effected rows is " + Price_Tiers_History.Rows.Count.ToString();
            }
            catch(Exception e) {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\" + error + \"}";
                return result;

            }
            result = Get_POS_Price_Tiers_History_Qry(ItemQID, PriceQID, FromDateTime, ToDateTime, iAccountQID);
            return result;


        }

        private System.Guid? GetPriceQID(System.String iUID, System.String Description)
        {
            iCore.Pos.POS_Price_Tiers_History Price_Tiers_History = new iCore.Pos.POS_Price_Tiers_History(Hallmark);
            System.Data.DataRow iAcc;
            System.Guid? PriceQID = null;
            System.Guid? iAccountQID = null;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            try { 
            PriceQID = Price_Tiers_History.dbo_GetPriceQID(
                                                            iUID,
                                                            Description,
                                                            iAccountQID);

            return PriceQID;
            }
            catch (Exception e)
            {
                string error = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return PriceQID;

            }
        }

        private System.Guid? GetItemQID(System.String iUID, System.String Name)
        {
            iCore.Pos.POS_Price_Tiers_History Price_Tiers_History = new iCore.Pos.POS_Price_Tiers_History(Hallmark);
            System.Data.DataRow iAcc;
            System.Guid? ItemQID = null;
            System.Guid? iAccountQID = null;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];

            try
            {
                ItemQID = Price_Tiers_History.dbo_GetItemQID(
                                                                iUID,
                                                                Name,
                                                                iAccountQID);
                return ItemQID;
            }
            catch (Exception e)
            {
                string error = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return ItemQID;

            }
        }

        bool AcceptPriceTiers(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "ID": result = true; break;
                case "Description": result = true; break;
                case "StopTaxes": result = true; break;
                case "IsIncludeTax": result = true; break;
                case "MaxDiscount": result = true; break;
                case "MinDiscount": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangiUID": result = true; break;
                case "iLangDescription": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptItems(string name)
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
        
        public bool CheckIfPOS_Price_Tiers_History_Exists_Qry(Guid? ItemQID, Guid? PriceQID, DateTime? FromDateTime, DateTime? ToDateTime, Guid? iAccountQID)
        {
            
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.String BarCode = null;
            System.Guid? UomQID = null;
            System.Guid? PackageQID = null;
            System.Guid? ExtensionQID = null;
            System.Guid? ValueQID = null;
            System.Int32? CopyID = null;
            System.Guid? CurrencyQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            #endregion

            iCore.Pos.POS_Price_Tiers_History Price_Tiers_History = new iCore.Pos.POS_Price_Tiers_History(Hallmark);
            #region try_Price_Tiers_History

            #region CheckIfPOS_Price_Tiers_History_Exists_Qry  
            Price_Tiers_History.POS_Price_Tiers_History_Sp_Qry(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     ItemQID,
                                     PriceQID,
                                     FromDateTime,
                                     ToDateTime,
                                     BarCode,
                                     UomQID,
                                     PackageQID,
                                     ExtensionQID,
                                     ValueQID,
                                     CopyID,
                                     CurrencyQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Top,
                                     Where,
                                     Keyword,
                                     Order);
            #endregion
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            System.Guid? QryItemQID = null;
            System.Guid? QryPriceQID = null;
            System.DateTime? QryFromDateTime = null;
            System.DateTime? QryToDateTime = null;

            foreach (System.Data.DataRow dr in Price_Tiers_History.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Price_Tiers_History.Columns)
                {
                    if (!AcceptQry(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];                
                    //string datastring = "";

                    if (dc.ColumnName == "ItemQID") {
                         //QryItemQID = data;
                         QryItemQID = (Guid)data;
                    }
                    else if (dc.ColumnName == "PriceQID")
                    {
                        QryPriceQID = (Guid)data;
                    }
                    else if (dc.ColumnName == "FromDateTime")
                    {
                        QryFromDateTime = (DateTime)data;
                    }
                    else if (dc.ColumnName == "ToDateTime")
                    {
                        QryToDateTime = (DateTime)data;
                    }  
                }
            }

            if (ItemQID == QryItemQID && PriceQID == QryPriceQID && FromDateTime == QryFromDateTime && ToDateTime == QryToDateTime)
            {
                //this record already exists
                return true;
            }
            else
            {
                return false; 
            }
            #endregion
        }

        public string Get_POS_Price_Tiers_History_Qry(System.Guid? ItemQID, System.Guid? PriceQID, System.DateTime? FromDateTime, System.DateTime? ToDateTime,System.Guid? iAccountQID)
        {
            string result = "";
            //languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.String BarCode = null;
            System.Guid? UomQID = null;
            System.Guid? PackageQID = null;
            System.Guid? ExtensionQID = null;
            System.Guid? ValueQID = null;
            System.Int32? CopyID = null;
            System.Guid? CurrencyQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;


            //System.Data.DataRow iAcc;
            //if (HttpContext.Current.Session["iAcc"] == null)
            //{
            //    result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
            //    return result;
            //}
            //else
            //{
            //    iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            //    iAccountQID = (Guid)iAcc["iQID"];
            //}
            #endregion

            iCore.Pos.POS_Price_Tiers_History Price_Tiers_History = new iCore.Pos.POS_Price_Tiers_History(Hallmark);

            #region try_Price_Tiers_History
            try
            {
                #region GetPrice_Tiers_History  
                Price_Tiers_History.POS_Price_Tiers_History_Sp_Qry(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     ItemQID,
                                     PriceQID,
                                     FromDateTime,
                                     ToDateTime,
                                     BarCode,
                                     UomQID,
                                     PackageQID,
                                     ExtensionQID,
                                     ValueQID,
                                     CopyID,
                                     CurrencyQID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Price_Tiers_History.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 3;

                foreach (System.Data.DataColumn dc in Price_Tiers_History.Columns)
                {
                    if (!AcceptQry(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    else if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else if (dc.ColumnName.Contains("QID") || dc.ColumnName == "ValueSeries")
                    {
                        datastring = data.ToString();
                    }
                    else if (dc.ColumnName.Contains("Price") || dc.ColumnName.Contains("Discount"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValueN2(data, Dec);
                    }
                    else
                        datastring = data.ToString();
                    row.Add(dc.ColumnName, datastring);
                }
                rows.Add(row);
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";
            return result;
        }

        bool AcceptQry(string name)
        {
            bool result = false;
            switch (name)
            {
                case "ItemQID": result = true; break;
                case "PriceQID": result = true; break;
                case "FromDateTime": result = true; break;
                case "ToDateTime": result = true; break;
                case "BarCode": result = true; break;
                case "UomQID": result = true; break;
                case "PackageQID": result = true; break;
                case "ExtensionQID": result = true; break;
                case "ValueQID": result = true; break;
                case "CopyID": result = true; break;
                case "CurrencyQID": result = true; break;
                case "OldPrice": result = true; break;
                case "Price": result = true; break;
                case "LocalPrice": result = true; break;
                case "MinimumPrice": result = true; break;
                case "MaximumPrice": result = true; break;
                case "MaximumDiscount": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangBarCode": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "PriceQID_Description": result = true; break;
                case "iLangPriceQID_Description": result = true; break;
                case "BarCode_BarCode": result = true; break;
                case "iLangBarCode_BarCode": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "iLangCurrencyQID_Name": result = true; break;
                case "ValueQID_Name": result = true; break;
                case "iLangValueQID_Name": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "iLangExtensionQID_Name": result = true; break;
                case "CopyID_OriginNumber": result = true; break;
                case "iLangCopyID_OriginNumber": result = true; break;
                case "ValueQID_iEntryTime": result = true; break;
                case "iLangValueQID_iEntryTime": result = true; break;
                case "PackageQID_iEntryTime": result = true; break;
                case "iLangPackageQID_iEntryTime": result = true; break;
                case "UomQID_iEntryTime": result = true; break;
                case "iLangUomQID_iEntryTime": result = true; break;
                case "ItemQID_Name": result = true; break;
                case "iLangItemQID_Name": result = true; break;
                case "PackageQID_Name": result = true; break;
                case "iLangPackageQID_Name": result = true; break;
                case "UomQID_Name": result = true; break;
                case "iLangUomQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }
    }
}
